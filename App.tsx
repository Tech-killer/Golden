import { useState } from "react";
import { View } from "react-native";
import Home from "./components/Home";
import Step1 from "./components/step1";
import Step2 from "./components/step2";
import Step3 from "./components/step3";
import Step4 from "./components/step4";
import Step5 from "./components/step5";
import Step6 from "./components/step6";
import Step7 from "./components/step7";
import Step8 from "./components/step8";
import Step9 from "./components/step9";
import Step10 from "./components/step10";
import Step11 from "./components/step11";
import Step12 from "./components/step12";
import Step13 from "./components/step13";
import Step14 from "./components/step14";
import Step15 from "./components/step15";
import Step16 from "./components/step16";
import Step17 from "./components/step17";
import Step18 from "./components/step18";
import Step19 from "./components/step19";
import Step20 from "./components/step20";
import Step21 from "./components/step21";
import Step22 from "./components/step22";
import Step23 from "./components/step23";
import Step24 from "./components/step24";
import Step25 from "./components/step25";
import "./global.css";

export default function App() {
  const [currentScreen, setCurrentScreen] = useState('home');

  const handleStartProtocol = () => {
    setCurrentScreen('step1');
  };

  const handleNavigateBack = () => {
    setCurrentScreen('home');
  };

  const handleNextStep = () => {
    // Golden Minute Timer Flow
    if (currentScreen === 'step1') { // Position Newborn
      setCurrentScreen('step2');
    } else if (currentScreen === 'step2') { // Maintain Warmth
      setCurrentScreen('step3');
    } else if (currentScreen === 'step3') { // Check Tone & Cry - can skip to Step 21 if good
      setCurrentScreen('step4');
    } else if (currentScreen === 'step4') { // Open Airway
      setCurrentScreen('step5');
    } else if (currentScreen === 'step5') { // Suction Mouth
      setCurrentScreen('step6');
    } else if (currentScreen === 'step6') { // Suction Nose
      setCurrentScreen('step7');
    } else if (currentScreen === 'step7') { // Dry & Stimulate
      setCurrentScreen('step8');
    } else if (currentScreen === 'step8') { // Check Spontaneous Breathing - can skip to Step 21 if breathing
      setCurrentScreen('step9');
    
    // PPV Protocol Flow
    } else if (currentScreen === 'step9') { // Prepare PPV Equipment
      setCurrentScreen('step10');
    } else if (currentScreen === 'step10') { // Two-Hand Mask Seal
      setCurrentScreen('step11');
    } else if (currentScreen === 'step11') { // Begin PPV
      setCurrentScreen('step12');
    } else if (currentScreen === 'step12') { // Start 30-sec Timer
      setCurrentScreen('step13');
    } else if (currentScreen === 'step13') { // Monitor Chest Rise
      setCurrentScreen('step14');
    } else if (currentScreen === 'step14') { // Check HR >100 - can skip to Step 21 if >100
      setCurrentScreen('step15');
    } else if (currentScreen === 'step15') { // HR 60-100: MR-SOPA - can skip to Step 21 if improved
      setCurrentScreen('step16');
    } else if (currentScreen === 'step16') { // MR-SOPA Sequence
      setCurrentScreen('step17');
    } else if (currentScreen === 'step17') { // Check Chest Rise & HR - can skip to Step 21 if improved
      setCurrentScreen('step18');
    } else if (currentScreen === 'step18') { // Prepare Chest Compressions
      setCurrentScreen('step19');
    } else if (currentScreen === 'step19') { // Begin Chest Compressions 3:1 Ratio
      setCurrentScreen('step20');
    } else if (currentScreen === 'step20') { // Increase Oxygen to 100%
      setCurrentScreen('step22');
    
    // Compression & Epinephrine Protocol Flow
    } else if (currentScreen === 'step22') { // HR <60: Compressions + Ventilation - can skip to Step 21 if HR >60
      setCurrentScreen('step23');
    } else if (currentScreen === 'step23') { // Vascular Access + Epinephrine Prep
      setCurrentScreen('step24');
    } else if (currentScreen === 'step24') { // Epinephrine Administration
      setCurrentScreen('step25');
    } else if (currentScreen === 'step25') { // Log & Reassess - can skip to Step 21 if improved
      setCurrentScreen('step21'); // Default to stabilization after reassessment
    }
  };

  const handleJumpToStep21 = () => {
    setCurrentScreen('step21');
  };

  const handleReturnToCompressions = () => {
    setCurrentScreen('step22');
  };

  const handleCompleteProtocol = () => {
    setCurrentScreen('home');
  };

  const renderScreen = () => {
    switch (currentScreen) {
      case 'step1':
        return (
          <Step1 
            onNavigateBack={handleNavigateBack} 
            onNextStep={handleNextStep}
          />
        );
      case 'step2':
        return (
          <Step2 
            onNavigateBack={handleNavigateBack} 
            onNextStep={handleNextStep}
          />
        );
      case 'step3':
        return (
          <Step3 
            onNavigateBack={handleNavigateBack} 
            onNextStep={handleNextStep}
            onSkipToStep21={handleJumpToStep21}
          />
        );
      case 'step4':
        return (
          <Step4 
            onNavigateBack={handleNavigateBack} 
            onNextStep={handleNextStep}
          />
        );
      case 'step5':
        return (
          <Step5 
            onNavigateBack={handleNavigateBack} 
            onNextStep={handleNextStep}
          />
        );
      case 'step6':
        return (
          <Step6 
            onNavigateBack={handleNavigateBack} 
            onNextStep={handleNextStep}
          />
        );
      case 'step7':
        return (
          <Step7 
            onNavigateBack={handleNavigateBack} 
            onNextStep={handleNextStep}
          />
        );
      case 'step8':
        return (
          <Step8 
            onNavigateBack={handleNavigateBack} 
            onNextStep={handleNextStep}
            onSkipToStep21={handleJumpToStep21}
          />
        );
      case 'step9':
        return (
          <Step9 
            onNavigateBack={handleNavigateBack} 
            onNextStep={handleNextStep}
            onSkipToStep21={handleJumpToStep21}
          />
        );
      case 'step10':
        return (
          <Step10 
            onNavigateBack={handleNavigateBack} 
            onNextStep={handleNextStep}
          />
        );
      case 'step11':
        return (
          <Step11 
            onNavigateBack={handleNavigateBack} 
            onNextStep={handleNextStep}
          />
        );
      case 'step12':
        return (
          <Step12 
            onNavigateBack={handleNavigateBack} 
            onNextStep={handleNextStep}
          />
        );
      case 'step13':
        return (
          <Step13 
            onNavigateBack={handleNavigateBack} 
            onNextStep={handleNextStep}
          />
        );
      case 'step14':
        return (
          <Step14 
            onNavigateBack={handleNavigateBack} 
            onNextStep={handleNextStep}
          />
        );
      case 'step15':
        return (
          <Step15 
            onNavigateBack={handleNavigateBack} 
            onNextStep={handleNextStep}
            onSkipToStep21={handleJumpToStep21}
          />
        );
      case 'step16':
        return (
          <Step16 
            onNavigateBack={handleNavigateBack} 
            onNextStep={handleNextStep}
          />
        );
      case 'step17':
        return (
          <Step17 
            onNavigateBack={handleNavigateBack} 
            onNextStep={handleNextStep}
            onSkipToStep21={handleJumpToStep21}
          />
        );
      case 'step18':
        return (
          <Step18 
            onNavigateBack={handleNavigateBack} 
            onNextStep={handleNextStep}
          />
        );
      case 'step19':
        return (
          <Step19 
            onNavigateBack={handleNavigateBack} 
            onNextStep={handleNextStep}
          />
        );
      case 'step20':
        return (
          <Step20 
            onNavigateBack={handleNavigateBack} 
            onNextStep={handleNextStep}
          />
        );
      case 'step21':
        return (
          <Step21 
            onNavigateBack={handleNavigateBack} 
            onCompleteProtocol={handleCompleteProtocol}
          />
        );
      case 'step22':
        return (
          <Step22 
            onNavigateBack={handleNavigateBack} 
            onNextStep={handleNextStep}
            onSkipToStep21={handleJumpToStep21}
          />
        );
      case 'step23':
        return (
          <Step23 
            onNavigateBack={handleNavigateBack} 
            onNextStep={handleNextStep}
          />
        );
      case 'step24':
        return (
          <Step24 
            onNavigateBack={handleNavigateBack} 
            onNextStep={handleNextStep}
          />
        );
      case 'step25':
        return (
          <Step25 
            onNavigateBack={handleNavigateBack} 
            onSkipToStep21={handleJumpToStep21}
            onReturnToCompressions={handleReturnToCompressions}
          />
        );
      default:
        return <Home onStartProtocol={handleStartProtocol} />;
    }
  };

  return (
    <View style={{ flex: 1 }}>
      {renderScreen()}
    </View>
  );
}