
export interface AIApi {
  id: string;
  name: string;
  description: string;
  category: ApiCategory;
  url: string;
  freeFeatures: string[];
  paidFeatures?: string[];
  hasFreeTrial: boolean;
  trialDuration?: string;
  requirements?: string[];
  tags: string[];
  popularity: 1 | 2 | 3 | 4 | 5; // 1-5 rating
}

export type ApiCategory = 
  | 'Text'
  | 'Image'
  | 'Audio'
  | 'Video'
  | 'Multimodal'
  | 'Search'
  | 'Embeddings'
  | 'Analytics'
  | 'Development'
  | 'Other';

export const apiCategories: ApiCategory[] = [
  'Text', 'Image', 'Audio', 'Video', 'Multimodal', 
  'Search', 'Embeddings', 'Analytics', 'Development', 'Other'
];

export const apiData: AIApi[] = [
  {
    id: 'openai-free',
    name: 'OpenAI Free Tier',
    description: 'Limited access to OpenAI models including GPT-3.5 Turbo.',
    category: 'Text',
    url: 'https://openai.com',
    freeFeatures: [
      'GPT-3.5 Turbo access',
      'Limited usage quota',
      'Text generation capabilities'
    ],
    paidFeatures: [
      'GPT-4 access',
      'Higher rate limits',
      'Priority access'
    ],
    hasFreeTrial: true,
    trialDuration: 'Limited tokens',
    tags: ['ChatGPT', 'GPT-3.5', 'NLP'],
    popularity: 5
  },
  {
    id: 'huggingface-inference',
    name: 'Hugging Face Inference API',
    description: 'Free tier for machine learning model inference for various tasks.',
    category: 'Multimodal',
    url: 'https://huggingface.co',
    freeFeatures: [
      'Access to open-source models',
      'Text, image, and audio processing',
      'Community models'
    ],
    hasFreeTrial: true,
    trialDuration: 'Unlimited with rate limits',
    tags: ['NLP', 'Computer Vision', 'Open Source'],
    popularity: 4
  },
  {
    id: 'stability-ai',
    name: 'Stability AI',
    description: 'Text-to-image generation API with limited free access.',
    category: 'Image',
    url: 'https://stability.ai',
    freeFeatures: [
      'Limited image generations',
      'Various style options',
      'Basic resolution options'
    ],
    paidFeatures: [
      'Higher generation limits',
      'Higher resolutions',
      'Commercial usage'
    ],
    hasFreeTrial: true,
    trialDuration: 'Limited generations',
    tags: ['Image Generation', 'Stable Diffusion', 'Creative AI'],
    popularity: 4
  },
  {
    id: 'replicate',
    name: 'Replicate',
    description: 'Run machine learning models in the cloud with a simple API.',
    category: 'Multimodal',
    url: 'https://replicate.com',
    freeFeatures: [
      'Limited free credits',
      'Access to open-source models',
      'Various models available'
    ],
    hasFreeTrial: true,
    trialDuration: 'Limited credits',
    tags: ['Model Hosting', 'Inference API', 'Multi-modal'],
    popularity: 3
  },
  {
    id: 'cohere-free',
    name: 'Cohere Free Tier',
    description: 'NLP API for text generation, classification, and embeddings.',
    category: 'Text',
    url: 'https://cohere.ai',
    freeFeatures: [
      'Limited API requests',
      'Text generation',
      'Text embeddings'
    ],
    hasFreeTrial: true,
    trialDuration: 'Ongoing with limits',
    tags: ['NLP', 'Embeddings', 'Text Generation'],
    popularity: 3
  },
  {
    id: 'claude-free',
    name: 'Anthropic Claude Free API',
    description: 'AI assistant API with free tier access.',
    category: 'Text',
    url: 'https://anthropic.com',
    freeFeatures: [
      'Limited Claude model access',
      'Text generation and completion'
    ],
    hasFreeTrial: true,
    trialDuration: '5 messages per day',
    tags: ['AI Assistant', 'NLP', 'Chat'],
    popularity: 4
  },
  {
    id: 'runwayml',
    name: 'RunwayML',
    description: 'Creative tools and APIs for AI-powered media editing.',
    category: 'Video',
    url: 'https://runwayml.com',
    freeFeatures: [
      'Limited Gen-1 video model usage',
      'Basic video editing capabilities'
    ],
    paidFeatures: [
      'Gen-2 model access',
      'Higher quality outputs',
      'Commercial license'
    ],
    hasFreeTrial: true,
    trialDuration: 'Limited generations',
    tags: ['Video Generation', 'Creative AI', 'Video Editing'],
    popularity: 3
  },
  {
    id: 'elevenlabs',
    name: 'ElevenLabs',
    description: 'AI voice cloning and text-to-speech API.',
    category: 'Audio',
    url: 'https://elevenlabs.io',
    freeFeatures: [
      'Limited minutes per month',
      'Access to base voice models',
      'Text-to-speech capabilities'
    ],
    hasFreeTrial: true,
    trialDuration: '10,000 characters/month',
    tags: ['TTS', 'Voice Cloning', 'Audio Generation'],
    popularity: 4
  },
  {
    id: 'llama-api',
    name: 'Meta Llama 2 (via providers)',
    description: 'Access to Meta\'s Llama 2 models through various providers.',
    category: 'Text',
    url: 'https://ai.meta.com/llama/',
    freeFeatures: [
      'Access to Llama models',
      'Text generation capabilities',
      'Access through various platforms'
    ],
    hasFreeTrial: true,
    trialDuration: 'Depends on provider',
    requirements: ['Account on hosting platforms'],
    tags: ['Open Source', 'LLM', 'NLP'],
    popularity: 3
  },
  {
    id: 'deepl-free',
    name: 'DeepL Free API',
    description: 'AI-powered language translation services.',
    category: 'Text',
    url: 'https://deepl.com',
    freeFeatures: [
      'Limited translations per month',
      'High-quality AI translation',
      'Support for major languages'
    ],
    hasFreeTrial: true,
    trialDuration: '500,000 characters/month',
    tags: ['Translation', 'Language', 'NLP'],
    popularity: 4
  },
  {
    id: 'gemini-free',
    name: 'Google Gemini API',
    description: 'Google\'s large language model with free tier access.',
    category: 'Multimodal',
    url: 'https://ai.google.dev/',
    freeFeatures: [
      'Limited Gemini Pro access',
      'Text generation',
      'Limited multimodal capabilities'
    ],
    hasFreeTrial: true,
    trialDuration: '60 requests/min',
    tags: ['Google', 'LLM', 'Multimodal'],
    popularity: 5
  },
  {
    id: 'mistral-free',
    name: 'Mistral AI Free Tier',
    description: 'Access to Mistral\'s efficient language models.',
    category: 'Text',
    url: 'https://mistral.ai/',
    freeFeatures: [
      'Mistral-7B and other models',
      'Text generation with rate limits',
      'Embeddings API'
    ],
    hasFreeTrial: true,
    trialDuration: 'Ongoing with rate limits',
    tags: ['LLM', 'Efficient Models', 'Open Weights'],
    popularity: 3
  }
];
