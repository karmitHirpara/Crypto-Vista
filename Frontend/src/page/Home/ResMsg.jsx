// const ResMsg = ({ message }) => {
//     return (
//       <div
//         className="max-w-[75%] px-4 py-2 bg-gray-200 text-black rounded-lg text-left text-sm shadow-gray-400 shadow-lg mr-auto font-semibold overflow-clip"
//         style={{
//           borderRadius: "15px 15px 15px 0",
//         }}
//       >
//         {message}
//       </div>
//     );
//   };

// export default ResMsg;

const ResMsg = ({ message }) => {
  return (
    <div
      className="max-w-[75%] px-4 py-2 bg-gray-200 text-center text-black rounded-lg text-left text-sm shadow-gray-400 shadow-lg mr-auto font-semibold overflow-hidden break-words"
      style={{
        borderRadius: "15px 15px 15px 0",
        wordWrap: "break-word",
        whiteSpace: "pre-wrap",
      }}
    >
      {message}
    </div>
  );
};

export default ResMsg;
