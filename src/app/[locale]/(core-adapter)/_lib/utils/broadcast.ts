'use client';

export const appChannel = new BroadcastChannel('app-broadcast');

export const broadcast = (type: string, payload?: unknown): void => {
	appChannel.postMessage({type, payload});
};
