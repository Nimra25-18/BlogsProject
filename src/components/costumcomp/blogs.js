import React from "react";

function Blogs({ name, text, button, ondelete }) {
  return (
    <div>
      <div className="mt-[60px] ml-10 w-[85%] bg-white h-[230px] rounded-[10px]  p-[25px] text-black text-[18px]">
        <div>
          <h4 className="font-bold">{name}</h4>
          <p>{text}</p>
          <div className="flex ">
            <div className="py-[9px]"> {button}</div>
            <div className="py-[9px] px-5">{ondelete}</div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Blogs;
