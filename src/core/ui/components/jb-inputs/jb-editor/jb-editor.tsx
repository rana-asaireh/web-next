import dynamic from 'next/dynamic';

const JbEditor = dynamic(() => import('./jb-editor-component'), {
	ssr: false
});

export default JbEditor;
