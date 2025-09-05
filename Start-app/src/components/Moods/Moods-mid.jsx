import './css/moods.css'
import ball from './media/circle.gif'
import { Link } from 'react-router-dom';

function MoodsMid() {
  return (
    <div className="moods-mid-container">
        <div className='moods-content'>
           <div className='moods-mid-cont'>
                <img src={ball} alt='ball'></img>
                <div className='moods-mid-ball-text'>
                    КАКОЙ ТЫ СЕГОДНЯ?
                </div>
            </div> 
        </div>
        <div className='moods-but-cont'>
            <div className='moods-but-top'>
                <button style={{ "--hover-color": "#C768FF" }}>мечтательный</button>
                <button style={{ "--hover-color": "#FF8A00" }}>в раздумьях</button>
                <button style={{ "--hover-color": "#6474FF" }}>утомился</button>
                <button style={{ "--hover-color": "#00C853" }}>окрылён</button>
            </div>
            <div className='moods-but-bootom'>
                <button style={{ "--hover-color": "#00BFA5" }}>отпускной</button>
                <button style={{ "--hover-color": "#FF4081" }}>ностальгирую</button>
                <button style={{ "--hover-color": "#FB595B" }}>взбудоражен</button>
                <button style={{ "--hover-color": "#FBF57D" }}>тусуюсь</button>
            </div>
            </div>
        <div className='accept-but'>
            <Link to="/equalizer">
            <button>Настроить</button>
            </Link>
        </div>
    </div>
  );
}

export default MoodsMid;
