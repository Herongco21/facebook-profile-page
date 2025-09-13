import React from 'react';
import ProfileHeader from './components/ProfileHeader';
import Tabs from './components/Tabs';
import Intro from './components/Intro';
import CreatePost from './components/CreatePost';
import Post from './components/Post';
import Friends from './components/Friends';
import './styles/App.css';

function App() {
  // Hardcoded data for the profile page
  const userData = {
    name: 'Rochel Herongco',
    bio: 'IMPORTANTE BUHI',
    profilePicture: '/profile.jpg',
    coverPhoto: '/cover.jpg',  
  };

  const introDetails = {
    location: 'Lives in Pagadian City, Philippines',
    work: 'Works at Home',
    education: 'Studied at Unsay study??',
  };

  const friendsData = [
    { id: 1, name: 'Adham Damada Sahibul', avatar: '/adam.jpg' },
    { id: 2, name: 'Jepoy Maniwang', avatar: '/jepy.jpg' },
    { id: 3, name: 'Junamie Adil Galabin', avatar: '/galabin.jpg' },
    { id: 4, name: 'Mark Collado', avatar: '/collado.jpg' },
    { id: 5, name: 'Shanonn Pearl Apale', avatar: '/apales.jpg' },
    { id: 6, name: 'Aniemae Fiel', avatar: '/fiel.png' },
  ];

  const postsData = [
  {
    author: {
      name: "Rochel Herongco",
      avatar: "/profile.jpg",
    },
    timestamp: "Just now",
    content: "gi tagaan lagi kog utok pero ikaw rapud ang sulod",
  },
  {
    author: {
      name: "Rochel Herongco",
      avatar: "/profile.jpg",
    },
    timestamp: "Just now",
    content: "not feeling well, unta gakson kog kwarta.",
  },
  {
    author: {
      name: "Rochel Herongco",
      avatar: "/profile.jpg",
    },
    timestamp: "Just now",
    content: "kapoy.",
  },
];


  return (
    <div className="app-container">
      <div className="mobile-view">
        <ProfileHeader user={userData} />
        <Tabs />
        <div className="profile-body">
          <div className="profile-body-left">
            <Intro details={introDetails} />
            <Friends friends={friendsData} />
          </div>
          <div className="profile-body-right">
            <CreatePost userAvatar={userData.profilePicture} />
            {postsData.map((post, index) => (
              <Post key={index} post={post} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
