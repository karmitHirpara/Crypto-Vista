const LoadingDots = () => {
  return (
    <div className="flex items-center justify-center">
      <span className="dot bg-gray-300 animate-bounce"></span>
      <span className="dot bg-gray-300 animate-bounce delay-200"></span>
      <span className="dot bg-gray-300 animate-bounce delay-400"></span>
      <style jsx>{`
        .dot {
          width: 8px;
          height: 8px;
          margin: 0 4px;
          border-radius: 50%;
        }
        .animate-bounce {
          animation: bounce 1.5s infinite;
        }
        .delay-200 {
          animation-delay: 0.2s;
        }
        .delay-400 {
          animation-delay: 0.4s;
        }
        @keyframes bounce {
          0%,
          80%,
          100% {
            transform: scale(0);
          }
          40% {
            transform: scale(1);
          }
        }
      `}</style>
    </div>
  );
};

export default LoadingDots;
