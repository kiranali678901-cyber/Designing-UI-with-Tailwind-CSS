import React from 'react'
import { CiBookmark } from "react-icons/ci";

function Cards(props) {
  return (
    <>
      {props.jobs.map((elem, idx) => (
        <div key={idx} className="card w-71.5 bg-gray-100 rounded">
          <div className="px-3 py-3 flex justify-between">
            <div className="px-1 py-1 border-2 rounded-full">
              <img
                className="h-6 rounded-full"
                src={elem.companyLogo}
                alt={elem.companyName}
              />
            </div>
            <div className="px-1 py-1">
              <CiBookmark className="text-2xl" />
            </div>
          </div>

          <div className="content gap-1.5 px-3 py-5">
            <p className="font-bold">
              {elem.companyName}
              <span className="text-xs text-gray-600"> {elem.timeAgo}</span>
            </p>
            <p className="text-lg font-bold">{elem.jobRole}</p>

            <div className="flex gap-2 m-1">
              <button className="bg-gray-300 rounded px-2 py-1">{elem.tag1}</button>
              <button className="bg-gray-300 rounded px-2 py-1">{elem.tag2}</button>
            </div>
          </div>

          <hr className="mx-2 mt-7" />

          <div className="flex justify-between items-center px-3 py-3">
            <div>
              <p className="text-lg font-bold">{elem.pay}</p>
              <p className="text-xs text-gray-600">{elem.location}</p>
            </div>
            <button className="bg-black rounded px-3 py-1 text-white">
              Apply Now
            </button>
          </div>
        </div>
      ))}
    </>
  );
}

export default Cards;
