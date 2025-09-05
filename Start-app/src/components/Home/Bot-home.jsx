import bot1 from './media/bot1.png'
import bot2 from './media/bot2.png'
import bot3 from './media/bot3.png'
import bot4 from './media/bot4.png'
import bot5 from './media/bot5.png'
import bot6 from './media/bot6.png'
import bot7 from './media/bot7.png'
import bot8 from './media/bot8.png'
import bot9 from './media/bot9.png'
import bot10 from './media/bot10.png'
import bot11 from './media/bot11.png'
import bot12 from './media/bot12.png'
import bot13 from './media/bot13.png'
import bot14 from './media/bot14.png'
import bot15 from './media/bot15.png'
import bot16 from './media/bot16.png'
import bot17 from './media/bot17.png'
import footer from './media/footer.png'

import './css/home-bot.css'

function HomeBot(){
    return(
        <div className='bot-main'>
            <div className="bot-block-home">
                <div className='block-bot'>
                    <div className='text-bot'>
                        Актуально сейчас
                    </div>
                    <img src={bot1} alt='bot1'></img>
                </div>
                <div className='block-bot'>
                    <img src={bot2} alt='bot2'></img>
                </div>
                <div className='block-bot'>
                    <div className='text-bot'>
                        Комедии START
                    </div>
                    <img src={bot3} alt='bot3'></img>
                </div>
                <div className='block-bot'>
                    <div className='text-bot'>
                        Молодые и дерзкие
                    </div>
                    <img src={bot4} alt='bot4'></img>
                </div>
                <div className='block-bot'>
                    <div className='text-bot'>
                        Фильмы START
                    </div>
                    <img src={bot5} alt='bot5'></img>
                </div>
                <div className='block-dab'>
                    <img src={bot6} alt='bot6'></img>
                    <img className='right-bot-img' src={bot7} alt='bot7'></img>
                </div>
                <div className='block-bot'>
                    <img src={bot8} alt='bot5'></img>
                </div>
                <div className='block-bot'>
                    <div className='text-bot'>
                        Выбор редакции
                    </div>
                    <img src={bot9} alt='bot5'></img>
                </div>
                <div className='block-bot'>
                    <div className='text-bot'>
                        Новые трейлеры
                    </div>
                    <img src={bot10} alt='bot5'></img>
                </div>
                <div className='block-bot'>
                    <div className='text-bot'>
                        Атмосферные детективы
                    </div>
                    <img src={bot11} alt='bot5'></img>
                </div>
                <div className='block-bot'>
                    <div className='text-bot'>
                        На реальных событиях
                    </div>
                    <img src={bot12} alt='bot5'></img>
                </div>
                <div className='block-bot'>
                    <div className='text-bot'>
                        Авторский взгляд
                    </div>
                    <img src={bot13} alt='bot5'></img>
                </div>
                <div className='block-bot'>
                    <img className='poster-bot' src={bot14} alt='bot5'></img>
                </div>
                <div className='block-bot'>
                    <img src={bot15} alt='bot5'></img>
                </div>
                <div className='block-bot'>
                    <div className='text-bot'>
                        Музыка на START
                    </div>
                    <img src={bot16} alt='bot5'></img>
                </div>
                <div className='block-bot'>
                    <div className='text-bot'>
                        Российское документальное кино
                    </div>
                    <img src={bot17} alt='bot5'></img>
                </div>
            </div>
            <div className='footer-home'>
                <img src={footer} alt='footer'></img>
            </div>
            </div>
    );
}

export default HomeBot;