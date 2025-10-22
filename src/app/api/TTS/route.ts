import { ElevenLabsClient } from '@elevenlabs/elevenlabs-js';
export async function POST(request: Request) {

  const elevenlabs = new ElevenLabsClient({
    apiKey: process.env.ELEVEN_LABS_API,
  });

  try {
    const audioStream = await elevenlabs.textToSpeech.stream('JBFqnCBsd6RMkjVDRZzb', {
      text: 'hello',
      modelId: 'eleven_multilingual_v2',
      outputFormat: 'mp3_44100_128'
    });

    return new Response(audioStream, {
      headers: {
        'Content-Type': 'audio/mpeg',
      },
    });

  } catch (error) {
    console.error(error);
    return new Response(JSON.stringify({ message: "Failed to get the audio" }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' }
    });
  }
}

