import React, { forwardRef } from 'react';
import { WithThemeProps } from '../types';

interface UserCardProps extends WithThemeProps {
  username: string;
  email: string;
}

const styles = {
  light: {
    background: '#ffffff',
    color: '#333333',
    border: '1px solid #dddddd',
  },
  dark: {
    background: '#2d3436',
    color: '#dfe6e9',
    border: '1px solid #636e72',
  },
};

export const UserCard = forwardRef<HTMLDivElement, UserCardProps>(
  ({ theme, username, email }, ref) => {
    
    const currentStyle = {
      padding: '20px',
      borderRadius: '10px',
      marginTop: '20px',
      width: '300px',
      transition: 'all 0.3s ease',
      ...styles[theme]
    };

    return (
      <div style={currentStyle} ref={ref}>
        <h3>👤 Карточка пользователя</h3>
        <p><strong>Имя:</strong> {username}</p>
        <p><strong>Email:</strong> {email}</p>
        <hr style={{ opacity: 0.3 }} />
        <small>Текущая тема: {theme}</small>
      </div>
    );
  }
);

UserCard.displayName = 'UserCard';