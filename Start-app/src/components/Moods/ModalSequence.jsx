import { useState, useEffect } from "react";
import "./css/modal.css";
import logomodal from './media/logomid.gif'
import logostart from './media/logo-start.svg'
import next from './media/right.svg'
import close from './media/close.svg'
import left from './media/left.svg'
import eqyel from './media/eq-y.svg'
import eqred from './media/eq-r.svg'
import accept from './media/accept.svg'
 
function ModalSequence({ onFinish }) {
  const [step, setStep] = useState(1);

  useEffect(() => {
    document.body.style.overflow = step <= 3 ? "hidden" : "auto";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [step]);

  if (step > 3) return null; 

  return (
    <div className="modal-overlay">
      <div className="modal-window">
        {step === 1 && (
          <>
          <div className="modal-content">
            <div className="tittle-modal">
                Не знаешь что посмотреть сегодня?
            </div>
            <div className="modal-mid-cont">
                <div className="modal-mid-cont-text">
                    Выбери свое
                </div>
                <img src={logomodal} alt="logomodal"></img>
            </div>
            <div className="modal-text-desc">
                <b>START</b> подберёт фильм, исходя <br />
                из твоих эмоций и предпочтений.<br />
                Настрой эмоциональные фильтры <br />
                или выбери готовый вариант из списка
            </div>
            <div className="logo-start">
                <img src={logostart} alt="logostart"></img>
            </div>
            <div className="modal-next">
                <img 
                src={next} 
                alt="Дальше" 
                className="modal-next-btn" 
                onClick={() => setStep(2)} 
                />
            </div>
            <div className="modal-close">
                <img src={close} alt="close" onClick={() => onFinish()}></img>
            </div>
            </div>
          </>
        )}
        {step === 2 && (
          <>
            <div className="modal-content">
            <div className="tittle-modal2">
                Выбери какой ты сегодня?
            </div>
            <div className="modal-text-desc2">
                Выбери подборку под своё настроение.<br /> 
                Фильмы и сериалы сгруппированы <br />
                по эмоциям и состояниям,<br /> 
                близким к тебе
            </div>
            <div className="modal-block-mood">
                  <div className="modal-block-mood-left">
                      <button style={{ border: "2px solid #FB595B", boxShadow: "0 0 15px #FB595B" }}>взбудоражен</button>
                      <button style={{ border: "2px solid #C768FF", boxShadow: "0 0 15px #C768FF" }}>мечтательный</button>
                  </div>
                  <div className="modal-block-mood-right">
                    <button style={{ border:"2px solid #6474FF", boxShadow: "0 0 15px #6474FF" }}>утомился</button>
                    <button style={{ border:"2px solid #FBF57D", boxShadow: "0 0 15px #FBF57D"}}>тусуюсь</button>
                  </div>
            </div>
            <div className="modal-next2">
                <img 
                src={next} 
                alt="Дальше" 
                className="modal-next-btn" 
                onClick={() => setStep(3)} 
                />
            </div>
            <div className="modal-back">
                <img 
                src={left} 
                alt="Дальше" 
                className="modal-next-btn" 
                onClick={() => setStep(1)} 
                />
            </div>
            <div className="modal-close2">
                <img src={close} alt="close" onClick={() => onFinish()}></img>
            </div>
            </div>
          </>
        )}
        {step === 3 && (
          <>
            <div className="modal-content">
            <div className="tittle-modal3">
                Настрой свой эмоциональный<br /> профиль под себя
            </div>
            <div className="modal-text-desc3">
                Задайте настроение с помощью<br /> 
                слайдеров, укажите формат<br /> 
                и категорию — и получите<br /> 
                персональные подборки фильмов<br /> 
                и сериалов
            </div>
            <div className="block-modal-eq">
              <div className="modal-genre-left">
                <div className="genre-text">
                  ФОРМАТ
                </div>
                <button>фильм</button>
              </div>
              <div className="modal-genre-right">
                <div className="genre-text">
                  КАТЕГОРИИ
                </div>
                <button>с друзьями</button>
              </div>
            </div>
            <div className="block-modal_lizer">
              <img src={eqred} alt="eqred"></img>
              <img src={eqyel} alt="eqyel"></img>
            </div>
            <div className="modal-next3">
                <img 
                src={accept} 
                alt="Дальше" 
                className="modal-next-btn" 
                onClick={() => setStep(4)} 
                />
            </div>
            <div className="modal-close3">
                <img src={close} alt="close" onClick={() => onFinish()}></img>
            </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default ModalSequence;
