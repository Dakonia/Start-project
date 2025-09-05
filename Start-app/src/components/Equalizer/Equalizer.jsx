import './css/equalizer.css'
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const SliderBlock = ({ labelLeft, labelRight, value, setValue, color, getBG }) => (
  <div className="slider-block">
    <div className="slider-labels">
      <span>{labelLeft}</span>
      <span>{labelRight}</span>
    </div>
    <input
      type="range"
      min="0"
      max="100"
      value={value}
      onChange={(e) => setValue(Number(e.target.value))}
      className="slider"
      style={getBG(value, color)}
    />
  </div>
);

function Equalizer() {
  const [slider1, setSlider1] = useState(50); // fun / sadness
  const [slider2, setSlider2] = useState(50); // cosiness / drive
  const [slider3, setSlider3] = useState(50); // reflect / off_head
  const [slider4, setSlider4] = useState(50); // love / to_be_alone

  const [activeButtons, setActiveButtons] = useState({});
  const navigate = useNavigate();

  const toggleButton = (key) => {
    setActiveButtons((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const getSliderBackground = (value, color) => {
    const center = 50;
    if (value === center) {
      return { background: '#A0A0A0', transition: 'background 0.2s ease' };
    }
    if (value > center) {
      return {
        background: `linear-gradient(to right, #A0A0A0 0%, #A0A0A0 ${center}%, ${color} ${center}%, ${color} ${value}%, #A0A0A0 ${value}%, #A0A0A0 100%)`,
        transition: 'background 0.2s ease'
      };
    } else {
      return {
        background: `linear-gradient(to right, #A0A0A0 0%, #A0A0A0 ${value}%, ${color} ${value}%, ${color} ${center}%, #A0A0A0 ${center}%, #A0A0A0 100%)`,
        transition: 'background 0.2s ease'
      };
    }
  };

  const handleApply = () => {
  const params = new URLSearchParams();
  const convert = (val) => (val / 100 * 5).toFixed(1);

  // Эмоции
  if (slider1 > 50) params.append("fun", convert(slider1));
  if (slider1 < 50) params.append("sadness", convert(100 - slider1));
  if (slider2 > 50) params.append("drive", convert(slider2));
  if (slider2 < 50) params.append("cosiness", convert(100 - slider2));
  if (slider3 > 50) params.append("off_head", convert(slider3));
  if (slider3 < 50) params.append("reflect", convert(100 - slider3));
  if (slider4 > 50) params.append("to_be_alone", convert(slider4));
  if (slider4 < 50) params.append("love", convert(100 - slider4));

  // Формат (только одна кнопка активна)
  if (activeButtons["film"]) params.append("type", "film");
  else if (activeButtons["serial"]) params.append("type", "series");

  // Категории (только одна кнопка)
  if (activeButtons["alone"]) params.append("watching_alone", "3");
  else if (activeButtons["friends"]) params.append("watching_with_friends", "3");
  else if (activeButtons["family"]) params.append("watching_with_family", "3");

  navigate(`/film?${params.toString()}`);
};


  return (
    <div className='eq-container'>
      <div className='eq-content'>
        <div className='eq-mid-cont'>
          <div className='eq-left-block'>
            <div className='eq-left-text'>ФОРМАТ</div>
            <div className='eq-left-but'>
              <button
                className={activeButtons["serial"] ? "active" : ""}
                onClick={() => toggleButton("serial")}
              >
                СЕРИАЛ
              </button>
              <button
                className={activeButtons["film"] ? "active" : ""}
                onClick={() => toggleButton("film")}
              >
                ФИЛЬМ
              </button>
            </div>
          </div>

          <div className='eq-mid-block'>
            <div className='mid-mid'>
              <div className='eq-mid-text'>НАСТРОЕНИЕ</div>
              <SliderBlock labelLeft="Повеселиться" labelRight="Погрустить" value={slider1} setValue={setSlider1} color="#FFDA22" getBG={getSliderBackground} />
              <SliderBlock labelLeft="Добавить уюта" labelRight="Испытать драйв" value={slider2} setValue={setSlider2} color="#FF3300" getBG={getSliderBackground} />
              <SliderBlock labelLeft="Задуматься" labelRight="Выключить голову" value={slider3} setValue={setSlider3} color="#9932CC" getBG={getSliderBackground} />
              <SliderBlock labelLeft="Ощутить любовь" labelRight="Побыть одному" value={slider4} setValue={setSlider4} color="#FF007F" getBG={getSliderBackground} />
            </div>
          </div>

          <div className='eq-right-block'>
            <div className='eq-right-text'>КАТЕГОРИИ</div>
            <div className='eq-right-but'>
              <button
                className={activeButtons["alone"] ? "active" : ""}
                onClick={() => toggleButton("alone")}
              >
                ОДИН
              </button>
              <button
                className={activeButtons["friends"] ? "active" : ""}
                onClick={() => toggleButton("friends")}
              >
                С ДРУЗЬЯМИ
              </button>
              <button
                className={activeButtons["family"] ? "active" : ""}
                onClick={() => toggleButton("family")}
              >
                С СЕМЬЕЙ
              </button>
            </div>
          </div>
        </div>
        <div className='eq-accept'>
          <button onClick={handleApply}>Применить</button>
        </div>
      </div>
    </div>
  );
}

export default Equalizer;
