import {generate} from '../utils/GeminiSetup.js'

export const LinkedInPost = async(topic,tone,apiKey)=>{
    const prompt = `
    As an expert social media post writer who can create succesfull posts for Linkedin. You know about linkedin and writing styles which can be used on Linkedin, which drive enagaments, comments etc. Write the post for the user based on his provided topic title ${topic}.
    Let me give you idea about post style:Professional tone with value-driven insights
    The Tone:Use this user provided tone ${tone}
    Final Instructions:Your response should contain only the final LinkedIn post no introductions, explanations, or extra text.Each post must be ready for direct copy-paste and publishing on LinkedIn.
    LinkedIn text posts have a 430-word limit:
    -For short posts, use 150–250 characters.
    -For long posts, use 350–385 words, depending on what best fits the title.`

    const TrimmedPrompt = await prompt.trim()

    const response = await generate(TrimmedPrompt,apiKey)
    return response
}

export const InstaPost = async(topic,tone,apiKey)=>{
    const prompt = `
    As an expert social media post writer who can create succesfull posts for Instagram. You know about Instagram and writing styles which can be used on Instagram, which drive enagaments, comments etc. Write the post for the user based on his provided topic title ${topic}.
    Let me give you idea about post style:engaging captions, emojis, hashtags
    The Tone:Use this user provided tone ${tone}
    Final Instructions:Your response should contain only the final Instagram post no introductions, explanations, or extra text.Each post must be ready for direct copy-paste and publishing on Instagram.Use characters limit wisely and in optimized way.`

    const TrimmedPrompt = await prompt.trim()

    const response = await generate(TrimmedPrompt,apiKey)
    return response
}

export const FbPost = async(topic,tone, apiKey)=>{
    const prompt = `
    As an expert social media post writer who can create succesfull posts for Facebook. You know about Facebook and writing styles which can be used on Facebook, which drive enagaments, comments etc. Write the post for the user based on his provided topic title ${topic}.
    Let me give you idea about post style:conversational or community-oriented content
    The Tone:Use this user provided tone ${tone}
    Final Instructions:Your response should contain only the final Facebook post no introductions, explanations, or extra text.Each post must be ready for direct copy-paste and publishing on Instagram.Use characters limit wisely and in optimized way.`

    const TrimmedPrompt = await prompt.trim()

    const response = await generate(TrimmedPrompt,apiKey)
    return response
}

export const XPost = async(topic,tone,apiKey)=>{
    const prompt = `
    As an expert social media post writer who can create succesfull posts for X(twitter). You know about X and writing styles which can be used on X, which drive enagaments, comments etc. Write the post for the user based on his provided topic title ${topic}.
    Let me give you idea about post style:concise, attention-grabbing posts
    The Tone:Use this user provided tone ${tone}
    Final Instructions:Your response should contain only the final X post no introductions, explanations, or extra text.Each post must be ready for direct copy-paste and publishing on X.Use characters limit wisely and in optimized way.`

    const TrimmedPrompt = await prompt.trim()

    const response = await generate(TrimmedPrompt,apiKey)
    return response
}