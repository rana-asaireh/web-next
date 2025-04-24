import {NextRequest, NextResponse} from 'next/server';

export const apiInterceptor = ({
	locale,
	request,
	currentUser
}: {
	locale: string;
	request: NextRequest;
	currentUser?: string;
}): NextResponse<unknown> => {
	if (locale) {
		request.nextUrl.searchParams.set('lang', locale?.toUpperCase());

		const newResponse = NextResponse.rewrite(request.nextUrl);

		if (currentUser && !request.headers.get('Authorization')) {
			newResponse.headers.set(
				'Authorization',
				'Bearer ' + JSON.parse(currentUser).accessToken
			);
		}

		return newResponse;
	}

	return NextResponse.next();
};
