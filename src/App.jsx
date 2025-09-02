import { useState } from "react";

const accordionData = [
  { id: 1, title: "Accordian 1", content: "React.js is an open-source JavaScript library developed and maintained by Facebook (Meta) for building user interfaces (UIs), especially single-page applications (SPAs)It is based on a component-driven architecture, where the UI is broken into reusable, independent pieces called components." },

  { id: 2, title: "Accordian 2", content: "JavaScript (JS) is a high-level, lightweight, interpreted programming language that is primarily used to make web pages interactive and dynamic.It is often called the language of the web because it runs directly in web browsers alongside HTML (structure) and CSS (styling) to create complete, interactive websites." },

  { id: 3, title: "Accordian 3", content: "Node.js is an open-source, cross-platform, runtime environment that allows developers to run JavaScript code outside the browser, typically on the server side." },
  { id: 4, title: "Accordian 4", content: "SQL (Structured Query Language) is a standard programming language used to store, manage, and manipulate data in relational databases (RDBMS)." },


]
function AccordionItem({ title, content, isExpanded, onToggle }) {
  return (
    <div
      className={`rounded-3xl bg-white overflow-hidden transition-all duration-300 ${
        isExpanded ? "max-h-96" : "max-h-20"
      }`}
    >
      <div
        className="flex justify-between items-center p-6 cursor-pointer"
        onClick={onToggle}
      >
        <div className="text-2xl font-bold">{title}</div>
        <i
          className={`bx bx-chevron-right text-4xl
            transition-all duration-300 ${isExpanded ? "rotate-90" : "rotate-0"}
          `}
        />
      </div>

      <div
        className={`px-5 pb-5 overflow-hidden transition-all duration-300 ${
          isExpanded ? "opacity-100" : "opacity-0"
        }`}
      >
        <div>{content}</div>
      </div>
    </div>
  );
}


function App() {
  const [expendedId, setExpendedId] = useState(null);
  
  const toggleExpand = (id) => {
    setExpendedId(expendedId === id ? null : id); 
    }
  return (
    <>
      <div className="min-h-screen flex items-center justify-center w-full bg-gradient-to-r from-indigo-500 to-sky-500">
        <div className="flex flex-col gap-3 max-w-md mx-auto">
         {accordionData.map((item) => (
          <AccordionItem
            key={item.id}
            {...item}
            isExpanded={expendedId === item.id}
            onToggle={() => toggleExpand(item.id)}
          />
         ) )}
        </div>

      </div>
    </>
  )
}
export default App;