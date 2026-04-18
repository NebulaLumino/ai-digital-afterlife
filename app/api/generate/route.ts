import { NextRequest, NextResponse } from 'next/server';
let _clientPromise: Promise<any> | null = null;

async function getClient() {
  if (!_clientPromise) {
    _clientPromise = (async () => {
      const { default: OpenAI } = await import('openai');
      return new OpenAI({ apiKey: process.env.OPENAI_API_KEY, baseURL: 'https://api.deepseek.com/v1' });
    })();
  }
  return _clientPromise;
}

export async function POST(req: NextRequest) {
  try {
    const { field1, field2, field3 } = await req.json();
    const client = await getClient();
    const completion = await client.chat.completions.create({
      model: 'deepseek-chat',
      messages: [{ role: 'user', content: `You are an ethics counselor specializing in digital legacy and AI-based afterlife preservation.

Values: {field1}
Legacy Goals: {field2}
Family: {field3}

Address: 1) The concept of a digital 'ghost' or AI simulation trained on a person's data — is this actually you?, 2) Property rights over digital assets and the deceased — who controls your data after death?, 3) Consent and identity: did you consent to being 'represented' by an AI?, 4) The impact on grieving loved ones — helpful memorial or obstruction of grief?, 5) Cultural and religious perspectives on death, memory, and the soul that might be relevant, 6) Practical recommendations: what to include in a digital legacy plan, 7) A thoughtful conclusion on the tension between technological possibility and human dignity. Be sensitive and avoid glib tech-optimism.` }],
    });
    return NextResponse.json({ result: completion.choices[0].message.content });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}