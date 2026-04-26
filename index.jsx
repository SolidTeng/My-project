import { useState } from "react";
import "./App.css";

function Greeting({ name, age, address }) {
  return (
    <h3 class ="text">
      ពីព្រោះអ្នកជាមនុស្សដំបូងបង្អស់ដែលធ្វើអោយខ្ញុំមានអារម្មណ៍ថាមានក្ដីសុខបំផុតដែលមិនធ្លាប់មានពីមុនមក ហើយក៏ជាមនុស្សដំបូងដែលខ្ញុំស្រឡាញ់លើសពីជីវិតខ្ញុំផងដែរ​
      ប៉ន្តែពេលនេះខ្ញុំបានបាត់បង់អ្នកហើយ។ ខ្ញុំមិនបន្ទោសអ្នកទេដែលចាកចេញពីខ្ញុំទៅ ពីព្រោះគ្រប់យ៉ាងវាជាកំហុសខ្ញុំខ្លួនឯងដែលតែងធ្វើរឿងមិនល្អដាក់អ្នក។
      ខ្ញុំសំទោសនៅរឿងកន្លងមកដែលបានធ្វើអោយអ្នកពិបាក។ 
      <h1>សុំទោស🙏</h1>
    </h3>
  );
}

function App() {
  const [showGreeting, setShowGreeting] = useState(false);

  function toggleGreeting() {
    setShowGreeting(!showGreeting);
    console.log(showGreeting);
  }

  return (
    <div>
      <h1>Do you want to know? Why i love you!❤️ </h1>
      <button onClick={toggleGreeting}>Click it for answer</button>
      {showGreeting && (
        <Greeting name="nana" age={20} address="Phnom Penh" />
      )}
    </div>
  );
}

export default App;
