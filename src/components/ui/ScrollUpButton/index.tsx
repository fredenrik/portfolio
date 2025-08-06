import React from 'react';
import './ScrollUpButton.css';
import {FontAwesomeIcon} from '@fortawesome/react-fontawesome';
import {faChevronUp} from '@fortawesome/free-solid-svg-icons';

interface ScrollUpButtonProps {
  show: boolean;
  onClick: () => void;
}

const ScrollUpButton: React.FC<ScrollUpButtonProps> = ({ show, onClick }) => {
  return (
    <div className={`scroll-up-btn ${show ? 'show' : ''}`} onClick={onClick}>
      <FontAwesomeIcon icon={faChevronUp} />

      <i className="fas fa-angle-up"></i>
    </div>
  );
};

export default ScrollUpButton;
