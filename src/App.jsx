import React from "react";
import "./index.css";
import Cards from "./components/cards.jsx"

import { CiBookmark } from "react-icons/ci";
const App = () => {
const jobOpenings = [
  {
    id: 1,
    companyLogo: "https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg",
    companyName: "Amazon",
    timeAgo: "5 days ago",
    jobRole: "Frontend Developer",
    tag1: "Mid Level",
    tag2: "Remote",
    pay: "$60/hr",
  },
  {
    id: 2,
    companyLogo: "https://upload.wikimedia.org/wikipedia/commons/0/08/Google_Logo.svg",
    companyName: "Google",
    timeAgo: "2 days ago",
    jobRole: "Senior Software Engineer",
    tag1: "Senior Level",
    tag2: "Hybrid",
    pay: "$120/hr",
  },
  {
    id: 3,
    companyLogo: "https://upload.wikimedia.org/wikipedia/commons/5/51/Facebook_f_logo_%282019%29.svg",
    companyName: "Meta",
    timeAgo: "1 week ago",
    jobRole: "UI/UX Designer",
    tag1: "Mid Level",
    tag2: "On-site",
    pay: "$55/hr",
  },
  {
    id: 4,
    companyLogo: "https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg",
    companyName: "Microsoft",
    timeAgo: "3 days ago",
    jobRole: "Cloud Solutions Architect",
    tag1: "Senior Level",
    tag2: "Remote",
    pay: "$130/hr",
  },
  {
    id: 5,
    companyLogo: "https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg",
    companyName: "Apple",
    timeAgo: "6 hours ago",
    jobRole: "iOS Developer",
    tag1: "Junior Level",
    tag2: "Hybrid",
    pay: "$45/hr",
  },
  {
    id: 6,
    companyLogo: "https://upload.wikimedia.org/wikipedia/commons/0/02/Paypal_logo.svg",
    companyName: "PayPal",
    timeAgo: "4 days ago",
    jobRole: "Backend Developer (Node.js)",
    tag1: "Mid Level",
    tag2: "Remote",
    pay: "$70/hr",
  },
  {
    id: 7,
    companyLogo: "https://upload.wikimedia.org/wikipedia/commons/5/5c/Tesla_Motors.svg",
    companyName: "Tesla",
    timeAgo: "1 day ago",
    jobRole: "Full Stack Engineer",
    tag1: "Senior Level",
    tag2: "On-site",
    pay: "$110/hr",
  },
  {
    id: 8,
    companyLogo: "https://upload.wikimedia.org/wikipedia/commons/1/19/Netflix_2015_logo.svg",
    companyName: "Netflix",
    timeAgo: "8 hours ago",
    jobRole: "DevOps Engineer",
    tag1: "Mid Level",
    tag2: "Remote",
    pay: "$90/hr",
  },
];

  return (
    <>
      
        <div className=" flex items-center justify-center  ml-10 mr-10 mt-20 px-6 py-6 flex-wrap gap-6 rounded">
          <Cards jobs={jobOpenings}/>
        </div>
   
    </>
  );
};
export default App;
