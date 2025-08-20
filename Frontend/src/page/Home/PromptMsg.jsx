const PromptMsg = ({ message }) => {
  return (
    <div
      className="max-w-[75%] px-4 py-2 bg-blue-500 text-white rounded-lg text-sm shadow-lg font-semibold ml-auto text-left overflow-clip"
      style={{
        borderRadius: "15px 15px 0 15px",
        wordWrap: "break-word",
        whiteSpace: "pre-wrap",
      }}
    >
      {message}
    </div>
  );
};

export default PromptMsg;
