import React from "react";

export default function AIWorkflowComparison({ Icon }) {
  const manualTasks = [
    { icon: "mail", label: "Send reply" },
    { icon: "database", label: "Update CRM" },
    { icon: "calendar_month", label: "Follow up" },
  ];

  const automatedTasks = [
    { icon: "mail", label: "Reply sent" },
    { icon: "database", label: "CRM updated" },
    { icon: "calendar_month", label: "Follow-up scheduled" },
  ];

  return (
    <section className="flex flex-col gap-8">
      {/* Section Heading */}
      <div className="text-center">
        <h2 className="text-[36px] md:text-[44px] font-medium tracking-[-0.025em] leading-[1.15] text-ink">
          Same AI.{" "}
          <span className="text-primary">
            Different outcome.
          </span>
        </h2>

        <p className="mt-4 text-[16px] md:text-[18px] text-sub-text max-w-[650px] mx-auto">
          Using AI is not the same as automating your business.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* LEFT — AI as a Tool */}
        <div className="bg-[#f3f4f5] border border-[#e3e5e8] rounded-[24px] p-5 md:p-7 flex flex-col">
          <h3 className="text-[24px] md:text-[28px] font-semibold text-ink">
            AI as a tool
          </h3>

          <p className="text-[15px] text-sub-text mt-2 mb-8">
            Get a response, but you still handle the next steps.
          </p>

          <div className="flex flex-col items-center flex-1">
            {/* Customer Inquiry */}
            <div className="w-full max-w-[300px] bg-white border border-[#e3e5e8] rounded-[14px] p-4 shadow-sm">
              <div className="flex items-center gap-3">
                <Icon
                  name="mail"
                  size={24}
                  className="text-[#737983]"
                />

                <div>
                  <p className="font-semibold text-[14px] text-ink">
                    Prospect inquiry
                  </p>

                  <p className="text-[12px] text-sub-text mt-1">
                    &quot;Can you send me more information?&quot;
                  </p>
                </div>
              </div>
            </div>

            <div className="aic-vertical-line" />

            {/* AI Chat Response */}
            <div className="w-full max-w-[300px] bg-white border border-[#e3e5e8] rounded-[14px] p-4 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 bg-[#f3f4f5] rounded-lg flex items-center justify-center">
                  <Icon
                    name="auto_awesome"
                    size={23}
                    className="text-ink"
                  />
                </div>

                <span className="font-semibold text-[15px]">
                  Answer generated
                </span>
              </div>

              <div className="mt-4 bg-[#f0f2f5] rounded-[10px] p-3 flex flex-col gap-2">
                <div className="h-2 rounded-full bg-[#cdd2da] w-full" />
                <div className="h-2 rounded-full bg-[#cdd2da] w-[85%]" />
                <div className="h-2 rounded-full bg-[#cdd2da] w-[65%]" />
              </div>
            </div>

            <div className="aic-vertical-line" />

            {/* Manual Task Connections */}
            <div className="aic-branch w-full" />

            {/* Incomplete Tasks */}
            <div className="grid grid-cols-3 gap-2 w-full">
              {manualTasks.map((task) => (
                <div
                  key={task.label}
                  className="aic-manual-task bg-white border border-[#dfe2e6] rounded-[12px] p-3 flex flex-col items-center text-center gap-2 min-h-[120px]"
                >
                  <Icon
                    name={task.icon}
                    size={24}
                    className="text-[#767c85]"
                  />

                  <span className="text-[12px] font-semibold text-ink">
                    {task.label}
                  </span>

                  <div className="w-4 h-4 border-[1.5px] border-[#a7adb7] rounded-[4px] mt-auto" />
                </div>
              ))}
            </div>
          </div>

          {/* Outcome */}
          <div className="mt-7 bg-[#e5e7eb] rounded-[12px] p-4 text-center">
            <p className="font-semibold text-[18px] text-ink">
              Answer generated.
            </p>

            <p className="text-[13px] text-sub-text mt-1">
              Manual work still remains.
            </p>
          </div>
        </div>

        {/* RIGHT — Our AI Workflow Solution */}
        <div className="bg-[#e8f0ff] border border-[#cfdef8] rounded-[24px] p-5 md:p-7 flex flex-col">
          <h3 className="text-[24px] md:text-[28px] font-semibold text-primary">
            Our AI workflow solution
          </h3>

          <p className="text-[15px] text-sub-text mt-2 mb-8">
            Coordinate the response and follow-through across
            your business tools.
          </p>

          <div className="flex flex-col items-center flex-1">
            {/* Customer Inquiry */}
            <div className="w-full max-w-[300px] bg-white border border-[#c9daf7] rounded-[14px] p-4 shadow-sm">
              <div className="flex items-center gap-3">
                <Icon
                  name="mail"
                  size={24}
                  className="text-primary"
                />

                <div>
                  <p className="font-semibold text-[14px] text-ink">
                    Prospect inquiry
                  </p>

                  <p className="text-[12px] text-sub-text mt-1">
                    &quot;Can you send me more information?&quot;
                  </p>
                </div>
              </div>
            </div>

            {/* Animated Input Connection */}
            <div className="aic-vertical-line aic-active-line" />

            {/* AI Workflow Engine */}
            <div className="relative w-full max-w-[300px] bg-[#1763e5] text-white rounded-[16px] px-5 py-6 shadow-[0_10px_30px_#1763e530]">
              <div className="flex items-center justify-center gap-3">
                <span className="aic-sparkle text-[30px] leading-none">
                  ✦
                </span>

                <div>
                  <p className="font-semibold text-[20px]">
                    AI workflow
                  </p>

                  <p className="text-[12px] text-white/80 mt-1">
                    Agents + your business tools
                  </p>
                </div>
              </div>

              {/* Human Oversight */}
              <div className="mt-4 bg-white/15 rounded-full px-3 py-2 flex items-center justify-center gap-2">
                <Icon
                  name="person"
                  size={16}
                  className="text-white"
                />

                <span className="text-[11px]">
                  Human review when needed
                </span>
              </div>
            </div>

            {/* Animated Output Connection */}
            <div className="aic-vertical-line aic-active-line aic-delay" />

            {/* Automated Task Connections */}
            <div className="aic-branch aic-blue-branch w-full" />

            {/* Automated Tasks */}
            <div className="grid grid-cols-3 gap-2 w-full">
              {automatedTasks.map((task, index) => (
                <div
                  key={task.label}
                  className={`aic-auto-task aic-task-${index + 1} bg-white border border-[#c9daf7] rounded-[12px] p-3 flex flex-col items-center text-center gap-2 min-h-[120px]`}
                >
                  <Icon
                    name={task.icon}
                    size={24}
                    className="text-primary"
                  />

                  <span className="text-[12px] font-semibold text-ink">
                    {task.label}
                  </span>

                  <div className="relative mt-auto w-5 h-5">
                    {/* Pending Indicator */}
                    <div className={`aic-pending aic-pending-${index + 1} absolute inset-0 border border-[#a7adb7] rounded-full`} />

                    {/* Animated Completion */}
                    <div className={`aic-check aic-check-${index + 1} absolute inset-0 bg-[#dcfce7] rounded-full flex items-center justify-center`}>
                      <Icon
                        name="check"
                        size={14}
                        className="text-[#16a34a]"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Outcome */}
          <div className="mt-7 bg-[#d5e4ff] rounded-[12px] p-4 text-center">
            <p className="font-semibold text-[18px] text-primary">
              Work coordinated.
            </p>

            <p className="text-[13px] text-sub-text mt-1">
              Your systems work together.
            </p>
          </div>
        </div>
      </div>

      {/* Animation Styles */}
      <style>{`
        .aic-vertical-line {
          width: 2px;
          height: 30px;
          background: #b9bec7;
          position: relative;
        }

        .aic-active-line {
          background: #1763e5;
        }

        .aic-active-line::after {
          content: "";
          position: absolute;
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: #ffffff;
          box-shadow: 0 0 8px #1763e5,
                      0 0 12px #1763e5;
          left: 50%;
          transform: translateX(-50%);
          animation: aicDataFlow 2s linear infinite;
        }

        .aic-delay::after {
          animation-delay: 0.7s;
        }

        .aic-branch {
          height: 20px;
          position: relative;
        }

        .aic-branch::before {
          content: "";
          position: absolute;
          left: 16.666%;
          right: 16.666%;
          top: 0;
          height: 20px;
          border-top: 2px solid #b9bec7;
          border-left: 2px solid #b9bec7;
          border-right: 2px solid #b9bec7;
          border-radius: 8px 8px 0 0;
        }

        .aic-branch::after {
          content: "";
          position: absolute;
          left: 50%;
          top: 0;
          width: 2px;
          height: 20px;
          transform: translateX(-50%);
          background: #b9bec7;
        }

        .aic-blue-branch::before {
          border-color: #1763e5;
        }

        .aic-blue-branch::after {
          background: #1763e5;
        }

        .aic-manual-task,
        .aic-auto-task {
          transition: transform 0.25s ease,
                      box-shadow 0.25s ease;
        }

        .aic-manual-task:hover,
        .aic-auto-task:hover {
          transform: translateY(-4px);
          box-shadow: 0 10px 25px #12367115;
        }

        .aic-sparkle {
          animation: aicPulse 3s ease-in-out infinite;
        }

        .aic-check-1 {
          animation: aicCheckOne 7s infinite;
        }

        .aic-check-2 {
          animation: aicCheckTwo 7s infinite;
        }

        .aic-check-3 {
          animation: aicCheckThree 7s infinite;
        }

        .aic-pending-1 {
          animation: aicPendingOne 7s infinite;
        }

        .aic-pending-2 {
          animation: aicPendingTwo 7s infinite;
        }

        .aic-pending-3 {
          animation: aicPendingThree 7s infinite;
        }

        @keyframes aicDataFlow {
          0% {
            top: 0;
            opacity: 0;
          }
          20% {
            opacity: 1;
          }
          80% {
            opacity: 1;
          }
          100% {
            top: 100%;
            opacity: 0;
          }
        }

        @keyframes aicPulse {
          0%, 100% {
            transform: scale(1);
            opacity: 1;
          }
          50% {
            transform: scale(1.15);
            opacity: 0.8;
          }
        }

        @keyframes aicCheckOne {
          0%, 25% {
            opacity: 0;
            transform: scale(0.5);
          }
          32%, 100% {
            opacity: 1;
            transform: scale(1);
          }
        }

        @keyframes aicCheckTwo {
          0%, 40% {
            opacity: 0;
            transform: scale(0.5);
          }
          47%, 100% {
            opacity: 1;
            transform: scale(1);
          }
        }

        @keyframes aicCheckThree {
          0%, 55% {
            opacity: 0;
            transform: scale(0.5);
          }
          62%, 100% {
            opacity: 1;
            transform: scale(1);
          }
        }

        @keyframes aicPendingOne {
          0%, 25% { opacity: 1; }
          32%, 100% { opacity: 0; }
        }

        @keyframes aicPendingTwo {
          0%, 40% { opacity: 1; }
          47%, 100% { opacity: 0; }
        }

        @keyframes aicPendingThree {
          0%, 55% { opacity: 1; }
          62%, 100% { opacity: 0; }
        }

        @media (prefers-reduced-motion: reduce) {
          .aic-active-line::after,
          .aic-sparkle,
          .aic-check,
          .aic-pending {
            animation: none !important;
          }

          .aic-check {
            opacity: 1;
          }

          .aic-pending {
            opacity: 0;
          }
        }
      `}</style>
    </section>
  );
}
