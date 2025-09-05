import './css/home-top.css';
import header from './media/head.png';
import top1 from './media/top1.png';
import top2 from './media/top2.png';
import top3 from './media/top3.png';

function HomeTop() {
  return (
    <div className='block-home'>
      <div className='head-top'>
        <img src={header} alt='header'></img>
      </div>
      <div className='main-block'>
        <div className='main-img-block'></div> {/* фон + градиент */}
        
        <div className='text-start'>
          ПОПРОБУЙТЕ START
        </div>
        <div className='text-start-mid'>
          Смотрите нашумевшие сериалы START, хиты кинопроката, 200+ телеканалов и детский<br />
          контент<br />
          бесплатно целый месяц. Отменить подписку можно в любой момент
        </div>
        <div className='start-button'>
          <button className='left-but-start'>Попробовать 30 дней бесплатно</button>
          <button className='right-but-start'>Подробнее</button>
        </div>
      </div>
      <div className='top1'>
        <img src={top1} alt='top1'></img>
      </div>
      <div className='top2'>
        <img src={top2} alt='top2'></img>
      </div>
      <div className='top3'>
        <img src={top3} alt='top3'></img>
      </div>
      </div>
  );
}

export default HomeTop;
