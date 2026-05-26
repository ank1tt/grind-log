import React from 'react';

interface LessonCardProps {
    title: string;
    description: string;
    completed: boolean;
}

const LessonCard: React.FC<LessonCardProps> = ({ title, description, completed }) => {
    return (
        <div className={`lesson-card ${completed ? 'completed' : ''}`}>
            <h3>{title}</h3>
            <p>{description}</p>
            <span>{completed ? 'Completed' : 'In Progress'}</span>
        </div>
    );
};

export default LessonCard;