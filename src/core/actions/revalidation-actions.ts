'use server';

import {revalidatePath} from 'next/cache';

export const revalidateByPath = async ({
	path
}: {
	path: string;
}): Promise<void> => {
	revalidatePath(path);
};
