'use client';

export const appChannel = new BroadcastChannel('app-sync');

export const broadcast = (type: string, payload?: unknown): void => {
	appChannel.postMessage({type, payload});
};
