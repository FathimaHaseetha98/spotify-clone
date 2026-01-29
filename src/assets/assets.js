import bell_icon from './bell.png'
import home_icon from './home.png'
import like_icon from './like.png'
import loop_icon from './loop.png'
import mic_icon from './mic.png'
import next_icon from './next.png'
import play_icon from './play.png'
import pause_icon from './pause.png'
import plays_icon from './plays.png'
import prev_icon from './prev.png'
import search_icon from './search.png'
import shuffle_icon from './shuffle.png'
import speaker_icon from './speaker.png'
import stack_icon from './stack.png'
import zoom_icon from './zoom.png'
import plus_icon from './plus.png'
import arrow_icon from './arrow.png'
import mini_player_icon from './mini-player.png'
import queue_icon from './queue.png'
import volume_icon from './volume.png'
import arrow_right from './right_arrow.png'
import arrow_left from './left_arrow.png'
import spotify_logo from './spotify_logo.png'
import clock_icon from './clock_icon.png'
import img1 from './img1.jpg'
//import img2 from './img2.jpg'
import img3 from './img3.jpg'
import img4 from './img4.jpg'
import img5 from './img5.jpg'
import img6 from './img6.jpg'
import img7 from './img7.jpg'
import img8 from './img8.jpg'
import img9 from './img9.jpg'
import img10 from './img10.jpg'
import img11 from './img11.jpg'
import img12 from './img12.jpg'
import img13 from './img13.jpg'
import img14 from './img14.jpg'
import img15 from './img15.jpg'
import img16 from './img16.jpg'
import Baarish from './Baarish.mp3'
import sudari from './sudari.mp3'
import minnalenee from './minnalenee.mp3'
import Enfriend from './Enfriend.mp3'
import CalmDown from './CalmDown.mp3'

export const assets = {
    bell_icon,
    home_icon,
    like_icon,
    loop_icon,
    mic_icon,
    next_icon,
    play_icon,
    plays_icon,
    prev_icon,
    search_icon,
    shuffle_icon,
    speaker_icon,
    stack_icon,
    zoom_icon,
    plus_icon,
    arrow_icon,
    mini_player_icon,
    volume_icon,
    queue_icon,
    pause_icon,
    arrow_left,
    arrow_right,
    spotify_logo,
    clock_icon
}

export const albumsData = [
    {   
        id:0,
        name: "Top 5 Tamil",
        image: img8,
        desc:"Here is the full playlist of popular Tamil hit songs ",
        bgColor:"#2a4365",
        songs: [
            {
                id: 0,
                name: "Friendship",
                image: img1,
                file: Enfriend,
                desc: "A friend’s smile is the best sunshine on a cloudy day",
                duration: "3:00"
            },

            {
                id: 1,
                name: "Check",
                image: img1,
                file: Enfriend,
                desc: "A friend’s smile is the best sunshine on a cloudy day",
                duration: "3:00"
            }
        ]

    },

  {   
        id:1,
        name: "ARR-HITS",
        image: img9,
        desc:"Playlist of popular AR Rahman Tamil hit songs",
        bgColor:"#22543d",
        songs: [
            {
                id: 2,
                name: "Check",
                image: img1,
                file: Enfriend,
                desc: "A friend’s ",
                duration: "3:00"
            },

            {
                id: 3,
                name: "Check",
                image: img1,
                file: Enfriend,
                desc: "A friend’s ",
                duration: "3:00"
            },

            {
                id: 4,
                name: "Check",
                image: img1,
                file: Enfriend,
                desc: "A friend’s ",
                duration: "3:00"
            }

        ]
    },


    {   
        id:2,
        name: "HARIS-HITS",
        image: img10,
        desc:"Playlist of popular Haris Tamil hit songs",
        bgColor:"#742a2a",
        songs: [
            {
                id: 5,
                name: "Check",
                image: img1,
                file: minnalenee,
                desc: "A friend’s ",
                duration: "3:00"
            }
        ]
    },
    {   
        id:3,
        name: "YUVEN-HITS",
        image: img16,
        desc:"Playlist of popular Yuven Tamil hit songs",
        bgColor:"#44337a",
        songs: [
            {
                id: 6,
                name: "Check",
                image: img1,
                file: minnalenee,
                desc: "A friend’s ",
                duration: "3:00"
            }
        ]
    },
    {   
        id:4,
        name: "D-HITS",
        image: img11,
        desc:"Playlist of popular Dhanush Tamil hit songs",
        bgColor:"#234e52",
        songs: [
            {
                id: 7,
                name: "Check",
                image: img1,
                file: minnalenee,
                desc: "A friend’s ",
                duration: "3:00"
            }
        ]
    },
    {   
        id:5,
        name: "Hasee Favorites",
        image: img15,
        desc:"My Fav Playlist of popular!",
        bgColor:"#744210",
        songs: [
            {
                id: 8,
                name: "Check",
                image: img1,
                file: minnalenee,
                desc: "A friend’s ",
                duration: "3:00"
            }
        ]
    }
]

export const songsData = [
    {
        id:0,
        name: "Friendship",
        image: img1,
        file:Enfriend,
        desc:"A friend’s smile is the best sunshine on a cloudy day",
        duration:"3:00"
    },
   
    {
        id:1,
        name: "Hope",
        image: img3,
        file:sudari,
        desc:"Hope is the light  guides us in the darkest times.",
        duration:"2:32"
    },
    {
        id:2,
        name: "Barish by Yaarian",
        image: img4,
        file:Baarish,
        desc:"its soulful melody and romantic lyrics",
        duration:"2:50"
    },
    {
        id:3,
        name: "On My Way by Alan Walker,",
        image: img5,
        file:sudari,
        desc:"catchy beat and uplifting lyrics,",
        duration:"3:10"
    },
    {
        id:4,
        name: "Calm Down by Rema",
        image: img14    ,
        file:CalmDown,
        desc:"The song blends upbeat melodies",
        duration:"2:45"
    },
    {
        id:5,
        name: "Heaven",
        image: img7,
        file:sudari,
        desc:"Heaven is not a place, but a state of mind.",
        duration:"2:18"
    },
    {
        id:6,
        name: "Minnale",
        image: img12,
        file:sudari,
        desc:"Put a smile on your face untill your death",
        duration:"2:35"
    }
]

