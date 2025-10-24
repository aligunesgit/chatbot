import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

const ASSISTANT_ID = process.env.OPENAI_ASSISTANT_ID;

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { message, threadId } = req.body;

    if (!message) {
      return res.status(400).json({ error: 'Message is required' });
    }

    let currentThreadId = threadId;

    if (!currentThreadId) {
      const thread = await openai.beta.threads.create();
      currentThreadId = thread.id;
    }

    await openai.beta.threads.messages.create(currentThreadId, {
      role: 'user',
      content: message,
    });

    const run = await openai.beta.threads.runs.create(currentThreadId, {
      assistant_id: ASSISTANT_ID,
    });

    let runStatus = await openai.beta.threads.runs.retrieve(
      currentThreadId,
      run.id
    );

    while (runStatus.status !== 'completed') {
      await new Promise((resolve) => setTimeout(resolve, 1000));
      runStatus = await openai.beta.threads.runs.retrieve(
        currentThreadId,
        run.id
      );

      if (runStatus.status === 'failed' || runStatus.status === 'expired') {
        return res.status(500).json({ 
          error: 'Assistant run failed',
          details: runStatus.last_error 
        });
      }
    }

    const messages = await openai.beta.threads.messages.list(currentThreadId);
    const assistantMessage = messages.data.find(
      (msg) => msg.role === 'assistant' && msg.run_id === run.id
    );

    if (!assistantMessage) {
      return res.status(500).json({ error: 'No response from assistant' });
    }

    const responseText = assistantMessage.content
      .filter((content) => content.type === 'text')
      .map((content) => content.text.value)
      .join('\n');

    return res.status(200).json({
      response: responseText,
      threadId: currentThreadId,
    });

  } catch (error) {
    console.error('OpenAI API Error:', error);
    return res.status(500).json({ 
      error: 'Internal server error',
      details: error.message 
    });
  }
}
