import { NextResponse } from 'next/server';

const aboutContent = {
  mission: "Right Media is a comprehensive news platform dedicated to bringing you the latest updates from MMU (Multimedia University) and beyond. We cover university news, regional events, national developments, world affairs, sports, and entertainment.",
  
  vision: "To be the leading source of reliable, timely, and engaging news content for the MMU community and the broader public.",
  
  values: [
    {
      title: "Accuracy",
      description: "We prioritize factual reporting and verify information before publication."
    },
    {
      title: "Transparency", 
      description: "We maintain open communication with our readers and sources."
    },
    {
      title: "Community",
      description: "We serve our university and local communities with relevant content."
    },
    {
      title: "Innovation",
      description: "We embrace new technologies to enhance the news experience."
    }
  ],
  
  team: [
    {
      name: "Editorial Team",
      description: "Experienced journalists and editors ensuring quality content."
    },
    {
      name: "Student Reporters",
      description: "MMU students bringing fresh perspectives and campus insights."
    },
    {
      name: "Technical Team",
      description: "Developers and designers creating an exceptional digital experience."
    }
  ],
  
  contact: {
    email: "contact@rightmedia.com",
    address: "Multimedia University, Cyberjaya Campus",
    social: {
      twitter: "@rightmedia",
      facebook: "RightMediaNews",
      instagram: "@rightmedia_news"
    }
  }
};

export async function GET() {
  return NextResponse.json(aboutContent);
}
