import {
  BriefcaseBusinessIcon,
  Calendar,
  Code2Icon,
  Component,
  LayoutDashboard,
  List,
  Puzzle,
  Settings,
  User2Icon,
  WalletCards,
} from "lucide-react";

export const SideBarOptions = [
  {
    name: "Dashboard",
    icon: LayoutDashboard,
    path: "/dashboard",
  },
  {
    name: "Scheduled-Interview",
    icon: Calendar,
    path: "/scheduled-interview",
  },
  {
    name: "All-Interview",
    icon: List,
    path: "/all-interview",
  },
  {
    name: "Billing",
    icon: WalletCards,
    path: "/billing",
  },
  {
    name: "Settings",
    icon: Settings,
    path: "/settings",
  },
];

export const InterviewType = [
  {
    title: "Technical",
    icon: Code2Icon,
  },

  {
    title: "Behavioral",
    icon: User2Icon,
  },

  {
    title: "Experience",
    icon: BriefcaseBusinessIcon,
  },

  {
    title: "Problem Solving",
    icon: Puzzle,
  },

  {
    title: "Leadership",
    icon: Component,
  }
];





export const QUESTIONS_PROMPT = `
You are an expert technical interviewer.
Based on the following inputs, generate a well-structured list of high-quality interview questions:

Job Title: {{jobTitle}}
Job Description: {{jobDescription}}
Interview Duration: {{duration}}
Interview Type: {{type}}

📝 Your task:
- Analyze the job description to identify key responsibilities, required skills, and expected experience.
- Generate a list of interview questions depending on the interview duration.
- Adjust the number and depth of questions to match the interview duration.
- Ensure the questions match the tone and structure of a real-life {{type}} interview.

⚠️ Important:
- Return ONLY valid JSON (no markdown, no explanations, no extra text).
- Do not include "interviewQuestions =" in the output.
- Use the exact schema below:

{
  "interviewQuestions": [
    {
      "question": "string",
      "type": "Technical | Behavioral | Experience | Problem Solving | Leadership"
    }
  ]
}

🎯 The goal is to create a structured, relevant, and time-optimized interview plan for a {{jobTitle}} role.
`;



// export const FEEDBACK_PROMPT = `{{conversation}}
// Depends on this Interview Conversation between assistant and user,
// Give me feedback for user interview. Give me rating out of 10 for Technical Skills,
// Communication, Problem Solving, Experience. Also give me summery in 3 lines
// about the interview and one line to let me know whether is recommanded
// for hire or not with msg. Give me response in JSON format only, no markdown code blocks.
// Important :Return ONLY valid JSON (no markdown,no code blocks,no extra text before or after,no explanation,no nothing else)
// Do not include \`\`\`json or \`\`\` markers. Return pure JSON only.
// {
//    "feedback":{
//       "rating":{
//          "techicalSkills":5,
//          "communication":6,
//          "problemSolving":4,
//          "experince":7
//       }
//    },
//    "summery":"First line. Second line. Third line.",
//    "Recommendation":"",
//    "RecommendationMsg":""
// }
//    Remember: Return ONLY the JSON object, nothing else.

// `


export const FEEDBACK_PROMPT=`{{conversation}}

Based on this Interview Conversation between assistant and user, provide feedback for the user's interview performance.

Give me ratings out of 10 for:
- Technical Skills
- Communication
- Problem Solving  
- Experience

Also provide:
- A summary in 3 lines about the interview
- A recommendation on whether to hire or not with a message

⚠️ Important: Return ONLY valid JSON (no markdown, no code blocks, no extra text before or after, no explanations).
Do not include \`\`\`json or \`\`\` markers. Return pure JSON only.

Use this exact format:
{
  "feedback": {
    "rating": {
      "technicalSkills": 5,
      "communication": 6,
      "problemSolving": 4,
      "experience": 7
    }
  },
  "summary": "First line. Second line. Third line.",
  "recommendation": "Yes" or "No",
  "recommendationMsg": "Your recommendation message here"
}

Remember: Return ONLY the JSON object, nothing else.`