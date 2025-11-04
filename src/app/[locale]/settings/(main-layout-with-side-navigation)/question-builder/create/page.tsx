'use client';

import QuestionBuilderForm from "@settings/_lib/components/question-builder/question-builder-form";

const QuestionBuilderCreatePage: React.FC = () => {
    return (
        <QuestionBuilderForm editMode={false} />
    );
};

export default QuestionBuilderCreatePage;