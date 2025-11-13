import { LinkedInPost, InstaPost, FbPost, XPost } from "../services/PostGenerationServices.js"

import reader from 'xlsx'

export const test = async (req, res) => {
    res.status(200).json({ message: "Test Success", success: true })
}

// export const generateLinkedInPost = async(req,res)=>{
//     const {topic,tone} = req.body

//     const TrimmedTopic = await topic.trim()
//     const TrimmedTone = await tone.trim()

//     const LinkedinPostFinal = await LinkedInPost(TrimmedTopic,TrimmedTone)

//     res.status(200).json({message:LinkedinPostFinal,success:true})
// }

export const generateInstaPost = async (req, res) => {
    const { topic, tone } = req.body

    const TrimmedTopic = await topic.trim()
    const TrimmedTone = await tone.trim()

    const InstaPostFinal = await InstaPost(TrimmedTopic, TrimmedTone)

    res.status(200).json({ message: InstaPostFinal, success: true })
}

// export const generateFbPost = async(req,res)=>{
//     const {topic,tone} = req.body

//     const TrimmedTopic = await topic.trim()
//     const TrimmedTone = await tone.trim()

//     const FbPostFinal = await FbPost(TrimmedTopic,TrimmedTone)

//     res.status(200).json({message:FbPostFinal,success:true})
// }

// export const generateXPost = async(req,res)=>{
//     const {topic,tone} = req.body

//     const TrimmedTopic = await topic.trim()
//     const TrimmedTone = await tone.trim()

//     const XPostFinal = await XPost(TrimmedTopic,TrimmedTone)

//     res.status(200).json({message:XPostFinal,success:true})
// }


const delay = (ms) => new Promise((res) => setTimeout(res, ms));

export const GenerateAllPosts = async (req, res) => {
    const { topic, tone, apiKey } = req.body

    if (!topic || !tone || !apiKey) {
        return res.status(400).json({ success: false, message: "One or More fields are missing" })
    }

    if (topic.length > 50 || tone.length > 50) {
        return res.status(400).json({ success: false, message: "Topic too long." });
    }

    try {
        const TrimmedTopic = topic.trim()
        const TrimmedTone = tone.trim()

        const XPostFinal = await XPost(TrimmedTopic, TrimmedTone, apiKey)
        await delay(2 * 60 * 1000); // wait 5 minutes
        const LinkedInPostFinal = await LinkedInPost(TrimmedTopic, TrimmedTone, apiKey)
        await delay(2 * 60 * 1000); // wait 5 minutes
        const FbPostFinal = await FbPost(TrimmedTopic, TrimmedTone, apiKey)
        await delay(2 * 60 * 1000); // wait 5 minutes
        const InstaPostFinal = await InstaPost(TrimmedTopic, TrimmedTone, apiKey)

        res.status(200).json({
            message: {
                XPostFinal,
                LinkedInPostFinal,
                FbPostFinal,
                InstaPostFinal
            }, success: true
        })

    } catch (err) {
        res.status(400).json({ message: "Post Generation Not Done", success: false })
    }
}


// export const GenerateAns = async(req,res)=>{
//     const {prompt} = req.body

//     const testresponse =await testres(prompt)

//     res.json({message:testresponse})

// }

export const createSheet = (req, res) => {

    const {insta,linkedin,facebook,x} = req.body

    const data = [
        { Platform: 'Instagram', Content:insta },
        { Platform: 'LinkedIn', Content: linkedin},
        { Platform: 'Facebook', Content: facebook },
        { Platform: 'X', Content: x },
       
    ];
    try{

    const workbook = reader.utils.book_new()

    const worksheet = reader.utils.json_to_sheet(data);

    reader.utils.book_append_sheet(workbook, worksheet, 'Sheet1');
    reader.writeFile(workbook, 'output.xlsx');
    
    const excelBuffer = reader.write(workbook, { bookType: 'xlsx', type: 'buffer' });

    // 4. Set the response headers to trigger a download
    res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
    res.setHeader('Content-Disposition', 'attachment; filename="downloaded_file.xlsx"');

    // 5. Send the buffer as the response
    res.send(excelBuffer)
}catch(err){
    return res.status(500).json({ message: "Error Ocurred" ,error:err})
}

}