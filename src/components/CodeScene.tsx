export default function CodeScene() {
  const codeLines = [
    <>
      <span className="text-purple-400">import</span> React{" "}
      <span className="text-purple-400">from</span>{" "}
      <span className="text-orange-300">'react'</span>;
    </>,
    <>
      <span className="text-purple-400">import</span> {"{ useState }"}{" "}
      <span className="text-purple-400">from</span>{" "}
      <span className="text-orange-300">'react'</span>;
    </>,
    <></>,
    <>
      <span className="text-purple-400">interface</span>{" "}
      <span className="text-green-300">Developer</span> {"{"}
    </>,
    <>
      {" "}
      name: <span className="text-blue-300">string</span>;
    </>,
    <>
      {" "}
      role: <span className="text-blue-300">string</span>;
    </>,
    <>
      {" "}
      skills: <span className="text-blue-300">string[]</span>;
    </>,
    <>{"}"}</>,
    <></>,
    <>
      <span className="text-purple-400">export default function</span>{" "}
      <span className="text-yellow-200">Home</span>() {"{"}
    </>,
    <>
      {" "}
      <span className="text-purple-400">const</span> [developer] ={" "}
      <span className="text-yellow-200">useState</span>&lt;
      <span className="text-green-300">Developer</span>&gt;({"{"}
    </>,
    <>
      {" "}
      name: <span className="text-orange-300">'Mustafidh Adi'</span>,
    </>,
    <>
      {" "}
      role: <span className="text-orange-300">'Full Stack Developer'</span>,
    </>,
    <>
      {" "}
      skills: [<span className="text-orange-300">'Laravel'</span>,{" "}
      <span className="text-orange-300">'React'</span>,{" "}
      <span className="text-orange-300">'PHP'</span>]
    </>,
    <> {"}"});</>,
    <></>,
    <>
      {" "}
      <span className="text-purple-400">return</span> (
    </>,
    <>
      {" "}
      &lt;<span className="text-red-300">main</span>{" "}
      <span className="text-green-300">className</span>=
      <span className="text-orange-300">"min-h-screen bg-black"</span>&gt;
    </>,
    <>
      {" "}
      &lt;<span className="text-red-300">h1</span>&gt;{"{developer.name}"}&lt;/
      <span className="text-red-300">h1</span>&gt;
    </>,
    <>
      {" "}
      &lt;/<span className="text-red-300">main</span>&gt;
    </>,
    <> );</>,
    <>{"}"}</>,
  ];

  return (
    <div className="flex h-full w-full items-center justify-center [perspective:1000px]">
      {/* Editor Window */}
<div className="w-full min-w-0 overflow-hidden rounded-lg border border-gray-700 bg-[#1e1e1e] shadow-2xl transition-transform duration-500 lg:[transform:rotateY(-5deg)_rotateX(2deg)] lg:hover:[transform:rotateY(0deg)_rotateX(0deg)]">

        {/* Title Bar */}
        <div className="flex h-8 items-center justify-between gap-2 border-b border-[#333842] bg-[#181818] px-2 sm:px-3">
          <div className="flex shrink-0 gap-1.5">
            <span className="h-2 w-2 rounded-full bg-red-400 sm:h-2.5 sm:w-2.5" />
            <span className="h-2 w-2 rounded-full bg-yellow-400 sm:h-2.5 sm:w-2.5" />
            <span className="h-2 w-2 rounded-full bg-green-400 sm:h-2.5 sm:w-2.5" />
          </div>

          <span className="truncate text-[9px] text-gray-400 sm:text-[10px]">
            portfolio — Visual Studio Code
          </span>

          <span className="shrink-0 text-[9px] text-gray-500">TSX</span>
        </div>

        <div className="flex min-h-[260px] sm:min-h-[300px]">
          {/* Activity Bar */}
          <div className="flex w-7 shrink-0 flex-col items-center gap-4 border-r border-[#333842] bg-[#181818] py-4 text-sm text-gray-500 sm:w-9 sm:gap-5 sm:text-base">
            <span className="text-white">▤</span>
            <span>⌕</span>
            <span>⑂</span>
            <span>⊞</span>
          </div>

          {/* Explorer - Hidden on Mobile */}
          <div className="hidden w-28 shrink-0 border-r border-[#333842] bg-[#181818] p-2 md:block lg:w-32">
            <p className="mb-3 text-[9px] font-semibold tracking-widest text-gray-400">
              EXPLORER
            </p>

            <p className="mb-2 text-[10px] text-gray-300">▾ PORTFOLIO</p>

            <div className="space-y-2 pl-2 text-[10px]">
              <p className="text-gray-400">▸ components</p>
              <p className="text-gray-400">▸ layouts</p>
              <p className="text-brand">⚛ Home.tsx</p>
              <p className="text-blue-400">TS App.tsx</p>
              <p className="text-blue-400">TS CodeScene.tsx</p>
              <p className="text-yellow-400">◇ package.json</p>
            </div>
          </div>

          {/* Code Editor */}
          <div className="min-w-0 flex-1">
            <div className="flex h-8 items-center border-b border-[#333842] bg-[#181818]">
              <div className="flex h-full items-center gap-2 border-t-2 border-brand bg-[#1e1e1e] px-3 text-[10px] text-gray-200">
                <span className="text-brand">⚛</span>
                Home.tsx
                <span className="text-gray-500">×</span>
              </div>
            </div>

            <div className="overflow-x-auto px-2 py-2 font-mono text-[9px] leading-[19px] text-gray-200 sm:px-3 sm:text-[10px] sm:leading-[20px]">
              {codeLines.map((line, index) => (
                <div key={index} className="flex min-w-max whitespace-pre">
                  <span className="mr-3 w-4 shrink-0 select-none text-right text-gray-600">
                    {index + 1}
                  </span>

                  <span className="text-gray-200">{line}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Status Bar */}
        <div className="flex h-5 items-center justify-between gap-2 bg-[#176b45] px-2 text-[8px] text-white sm:text-[9px]">
          <span>◈ main</span>
          <span className="truncate">TypeScript React · UTF-8 · Ln 24</span>
        </div>
      </div>
    </div>
  );
}
