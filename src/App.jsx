 import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import './App.css'

// function App() {
//   const [count, setCount] = useState(0)

//   return (
//     <>
//       <div>
//         <a href="https://vite.dev" target="_blank">
//           <img src={viteLogo} className="logo" alt="Vite logo" />
//         </a>
//         <a href="https://react.dev" target="_blank">
//           <img src={reactLogo} className="logo react" alt="React logo" />
//         </a>
//       </div>
//       <h1>Vite + React</h1>
//       <div className="card">
//         <button onClick={() => setCount((count) => count + 1)}>
//           count is {count}
//         </button>
//         <p>
//           Edit <code>src/App.jsx</code> and save to test HMR
//         </p>
//       </div>
//       <p className="read-the-docs">
//         Click on the Vite and React logos to learn more
//       </p>
//     </>
//   )
// }

// export default App

const messages = [
    "Learn React ⚛️",
    "Apply for jobs 💼",
    "Invest your new income 🤑",
  ];

export default function App() {
  return <div>
    <Steps/>
    <StepMessage>jbhfbv</StepMessage>
   
   
    
  </div>
}

function Steps(){
    // const step =1;
    const [step, setStep] = useState(1)
    const [isOpen, setIsOpen] = useState(true);
    // const [test , setTest] = useState({name:"jonas"});
    

    function handlePrevious(){

        // if (step>1)
        // setStep(step-1);

        if (step>1)
            setStep((s)=> s-1);
    };

    function handleNext(){

        if (step<3){
          setStep((s)=> s+1);
          // setStep((s)=> s+1);

        }
        

    // bad practice
    // test.name="hello";
    // setTest({name:"hello"});

    }; 

    function handleClose(){
        setIsOpen((is)=>!is);
    }
    return(
        
        <div className='relative'>
            <button className='close'onClick={handleClose}>&times;</button>
            {
            isOpen && (
           <div className="steps">
              <div className="numbers">
                <div className={step >= 1 ? "active": ""}>1</div>
                <div className={step >= 2 ? "active": ""}>2</div>
                <div className={step >= 3 ? "active": ""}>3</div>
              </div>
              <StepMessage step={step}> {messages[step-1]}
                <div className="buttons">  
                <button bgColor='#7950f2' textColor='#fff' onClick={()=>alert(`learn how to ${messages[step-1]}`)}>learn how </button>
              </div>
              
              </StepMessage>
              
             
              <div className="buttons">
                <Button
                bgColor='#7950f2'
                textcolor='#fff'
                onClick ={handlePrevious}>
                  <span>👈</span> Previous

                </Button>

                 <Button
                bgColor='#7950f2'
                textcolor='#fff'
                onClick ={handleNext}>
                  Next<span>👉</span>
                </Button>
               

                
              </div>
        
           </div>
            )}
        </div>
        

    )

}

function StepMessage({step,children}){
  return(
    <div className="message">
      <h3>Step {step}</h3>
                {/* {test.name} */}
            
              {children}
              </div>
  )
}

function Button({bgColor, textcolor, onClick, text , emoji ,children}){
  return (
    <button style={{backgroundColor: bgColor,color: textcolor }} 
    onClick={onClick}>
      
      {children}
    </button>


  )

}