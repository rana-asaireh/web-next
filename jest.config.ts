import type {Config} from 'jest';

const config: Config = {
	clearMocks: true,
	coveragePathIgnorePatterns: ['/node_modules/', '/.next/', '/.husky/'],
	testPathIgnorePatterns: ['/node_modules/', '/.next/'],
	testEnvironment: 'jsdom',
	preset: 'ts-jest',
	moduleNameMapper: {
		'^@/(.*)$': '<rootDir>/src/$1',
		'^@app/(.*)$': '<rootDir>/src/app/$1',
		'^@core/(.*)$': '<rootDir>/src/core/$1',
		'^@hooks/(.*)$': '<rootDir>/src/core/hooks/$1',
		'^@public/images/logos/jobbit-logo.webp$':
			'<rootDir>/__mocks__/fileMock.js',
		'^@public/(.*)$': '<rootDir>/public/$1',
		'^next/font/local$': '<rootDir>/__mocks__/next/font/local.js',
		'^next/font/google$': '<rootDir>/__mocks__/next/font/google.js',
		'^@auth/(.*)$': '<rootDir>/src/app/[locale]/(auth)/$1',
		'^@users/_lib/constants/constants$':
			'<rootDir>/src/app/[locale]/(users)/_lib/constants/constants.ts',
		'^@users/_lib/utils/users-management$':
			'<rootDir>/src/app/[locale]/(users)/_lib/utils/users-management.ts',
		'^@users/_lib/components/employer$':
			'<rootDir>/src/app/[locale]/(users)/_lib/components/employer/employer-active-subscription/styles/employer-active-subscription.module.css',
		'^@users/_lib/components/(.*)$':
			'<rootDir>/src/app/[locale]/(users)/_lib/components/$1',
		'^@users/_lib/(.*)$': '<rootDir>/src/app/[locale]/(users)/_lib/$1',
		'^@jobs/(.*)$': '<rootDir>/src/app/[locale]/jobs/$1',
		'^@search/(.*)$': '<rootDir>/src/app/[locale]/search/$1'
	},
	moduleFileExtensions: ['ts', 'tsx', 'js', 'jsx', 'json', 'node'],
	transform: {
		'^.+\\.(ts|tsx)$': [
			'ts-jest',
			{
				tsconfig: 'tsconfig.jest.json'
			}
		],
		'^.+\\.(js|jsx)$': 'babel-jest'
	},
	testMatch: ['**/?(*.)+(spec|test).[jt]s?(x)'],
	setupFilesAfterEnv: ['<rootDir>/setupTests.ts']
};

export default config;
