import '@testing-library/jest-dom';

// Mock matchMedia
Object.defineProperty(window, 'matchMedia', {
	writable: true,
	value: (query: unknown) => ({
		matches: false,
		media: query,
		onchange: null,
		addListener: jest.fn(),
		removeListener: jest.fn(),
		addEventListener: jest.fn(),
		removeEventListener: jest.fn(),
		dispatchEvent: jest.fn()
	})
});
// This is to mock the ResizeObserver for scrollArea Autosize in kb-select
class ResizeObserver {
	// eslint-disable-next-line no-empty-function
	observe() {}
	// eslint-disable-next-line no-empty-function
	unobserve() {}
	// eslint-disable-next-line no-empty-function
	disconnect() {}
}
window.ResizeObserver = ResizeObserver;

// List of style module paths to mock
const styleMocks = [
	'@mantine/dates/styles.css',
	'@mantine/dropzone/styles.css',
	'react-international-phone/style.css',
	'./src/core/ui/components/kb-inputs/kb-file-input/styles/kb-file.module.css',
	'@auth/_lib/components/signup/style/signup-card.module.css',
	'@users/_lib/components/employer',
	'@users/_lib/components/employer/employer-side-info-card/styles/employer-side-info-card.module.css',
	'@jobs/_lib/components/job-card/broadcast/style/broadcast.module.css'
];

// Mock each style module
styleMocks.forEach((style) => {
	jest.mock(style, () => ({}));
});
