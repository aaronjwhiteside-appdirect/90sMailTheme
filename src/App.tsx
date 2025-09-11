

import { useState, useEffect, useRef } from "react";
import "./App.css";

function App() {
  const [showModal, setShowModal] = useState(false);
  const mailSoundRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (showModal && mailSoundRef.current) {
      // Play from start
      mailSoundRef.current.currentTime = 0;
      mailSoundRef.current.play();
    }
  }, [showModal]);

  return (
    <div className="aol90s-root">
      <div className="aol90s-window">
        <div className="aol90s-titlebar">
          <span className="aol90s-title">America Online</span>
        </div>
        <div className="aol90s-body">
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/5/59/Aol_icon.svg"
            alt="AOL Icon"
            className="aol90s-icon"
          />
          <h1 className="aol90s-headline">You've Got Mail!</h1>
          <div className="aol90s-envelope">
            <span role="img" aria-label="Envelope" className="aol90s-envelope-emoji">✉️</span>
          </div>
          <p className="aol90s-msg">
            Relive the magic of the 90s. This site is inspired by the original AOL desktop, complete with the iconic “You’ve Got Mail!” greeting.
          </p>
          <button className="aol90s-btn" onClick={() => setShowModal(true)}>
            Check Inbox
          </button>
        </div>
      </div>
      <div className="aol90s-footer">America Online™ 1995-1999</div>

      {showModal && (
        <div className="aol90s-modal-overlay">
          <div className="aol90s-modal">
            <div className="aol90s-titlebar aol90s-modal-titlebar">
              <span className="aol90s-title">Mail Message</span>
            </div>
            <div className="aol90s-modal-body">
              <p className="aol90s-mailmsg-from"><b>From:</b> AOL Team &lt;aolteam@mail.aol.com&gt;</p>
              <p className="aol90s-mailmsg-subject"><b>Subject:</b> Welcome to AOL Mail!</p>
              <div className="aol90s-mailmsg-hr" />
              <div className="aol90s-mailmsg-content">
                <p>Hello,<br />
                  <br />Welcome to your brand new AOL inbox!<br />
                  We hope you enjoy this nostalgic trip back to the 1990s internet.<br />
                  <br />-- The AOL Team
                </p>
              </div>
              <button className="aol90s-btn aol90s-modal-okbtn" onClick={() => setShowModal(false)}>
                OK
              </button>
            </div>
          </div>
        </div>
      )}
      {/* Hidden AOL mail sound effect */}
      <audio src="/youvegotmail.mp3" ref={mailSoundRef} preload="auto" tabIndex={-1} />
    </div>
  );
}

export default App;
