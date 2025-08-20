import { Input } from "@/components/ui/input";
import LoadingDots from "./LoadingDots";
import React from "react";
import axios from "axios";
import { Button } from "@/components/ui/button";
import PromptMsg from "./PromptMsg";
import ResMsg from "./ResMsg";
import { CgCloseO } from "react-icons/cg";
import { apiBaseUrl } from "@/config/api";

const ChatBot = () => {
  const [isBoxOpen, setIsBoxOpen] = React.useState(false);
  const [responses, setResponses] = React.useState([]);
  const [loading, setLoading] = React.useState(false);

  const handleButtonClick = () => {
    setIsBoxOpen(!isBoxOpen);
  };

  const fatchCoinDetails = async (prompt) => {
    if (prompt === "") return;
    setLoading(true);
    try {
      const { data } = await axios.post(`${apiBaseUrl}/chatbot/chat`, {
        prompt,
      });
      console.log(data);
      const res = { message: data.message, role: "model" };

      setResponses((prev) => [...prev, res]);
    } catch (error) {
      setResponses((prev) => [
        ...prev,
        {
          message: "Failed to fetch response. Please try again.",
          role: "model",
        },
      ]);
      console.error("failed: ", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <Button
        className="w-auto px-4 py-2 rounded-full btn-primary"
        onClick={handleButtonClick}
      >
        Ask AI
      </Button>
      {isBoxOpen && (
        <div className="backdrop-blur-sm large-shadow shadow-2xl shadow-[#bebbbb] z-50 max-h-full bg-slate-400 bg-opacity-75 w-[90vw] md:w-[70vw] h-[85vh] fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 rounded-xl">
          <div className="h-[11%] pl-3 border border-gray-700 flex gap-x-4 items-center">
            <div className="flex items-center justify-between flex-auto gap-2">
              <div className="flex flex-col place-items-start">
                <p className="text-lg font-semibold text-white">Ask AI</p>
                <p className="text-sm text-gray-200">
                  Real Time Crypto Market Data
                </p>
              </div>
              <div className="flex justify-between gap-3 px-2 ">
                <Button
                  className="w-auto px-4 py-3 rounded-full btn-primary"
                  onClick={() => setResponses([])}
                >
                  Clear
                </Button>
                <CgCloseO
                size={40}
                onClick={handleButtonClick} />
              </div>
            </div>
          </div>
          <div className="h-[70%] overflow-y-auto flex flex-col gap-4">
            {responses.length === 0 ? (
              <div className="flex items-center justify-center h-full">
                <p className="text-2xl font-bold">Hi, I am AI Chat Bot</p>
              </div>
            ) : (
              <div className="flex flex-col items-baseline gap-3 px-5 py-5">
                {responses.map((item, index) =>
                  item.role === "user" ? (
                    <div className="flex flex-row self-end gap-2" key={index}>
                      <PromptMsg  message={item.message} />
                    </div>
                  ) : (
                    <div className="flex flex-row self-start gap-2" key={index}>
                      <ResMsg message={item.message} />
                    </div>
                  )
                )}
                {loading && (
                  <>
                    <LoadingDots />
                  </>
                )}
              </div>
            )}
          </div>

          <div className="flex flex-col items-center w-auto gap-4 px-3 py-20">
            <Input
              onKeyDown={(e) => {
                if (e.key === "Enter" && e.target.value !== "") {
                  const userMessage = e.target.value;
                  setResponses((prev) => [
                    ...prev,
                    { message: userMessage, role: "user" },
                  ]);
                  fatchCoinDetails(userMessage);
                  e.target.value = "";
                }
              }}
              type="text"
              className="w-full h-auto px-5 text-sm border border-gray-900 rounded-full outline-none"
              placeholder="Type your message here"
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default ChatBot;
