'use client';

import {createContext, JSX, useContext, useEffect, useState} from 'react';
import {IUserLoginData} from '@users/_lib/models/employer-login-data.interface';
import {usePathname} from 'next/navigation';
import {jbFetch} from '@core/utils/http/jb-fetch';

const UserContext = createContext<
	| {
			user: IUserLoginData | undefined;
			loading: boolean;
			fetchUser: () => Promise<void>;
	  }
				| undefined
				>(undefined);

export const UserProvider = ({
	children
}: {
	children: React.ReactNode;
}): JSX.Element => {
	const pathname = usePathname();
	const [user, setUser] = useState<IUserLoginData | undefined>(undefined);
	const [loading, setLoading] = useState<boolean>(true);

	const fetchUser = async () => {
		const {data: currentUser} = await jbFetch<{data: IUserLoginData}>(
			`/next-api/cookie?cookieName=CURRENT_USER`,
			{},
			process.env.NEXT_PUBLIC_FRONTEND_ENV
		);
		setUser(currentUser);
		setLoading(false);
	};

	useEffect(() => {
		if (!user) {
			fetchUser();
		}
	}, [pathname]);

	return (
		<UserContext.Provider value={{user, loading, fetchUser}}>
			{children}
		</UserContext.Provider>
	);
};

export const useCurrentUser = (): {
	user: IUserLoginData | undefined;
	loading: boolean;
	fetchUser: () => Promise<void>;
} => {
	const context = useContext(UserContext);
	if (!context) {
		throw new Error('useCurrentUser must be used within a UserProvider');
	}

	return context;
};
