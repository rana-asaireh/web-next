import {Box} from '@mantine/core';
import React from 'react';

const UpdateRoutingDoc = (): React.ReactElement => {
	// const router = useRouter();
	// const { routingDocId } = router.query;
	// const { user } = useCurrentUser();
	// const { data: routingDoc, error } = useKbFetch(`/api/routing-docs/${routingDocId}`);
	// const form = useZodForm({
	//     schema: getRoutingDocSchema(),
	//     defaultValues: routingDoc,
	// });
	//
	// useEffect(() => {
	//     if (error) {
	//         // Handle error (e.g., redirect or show a message)
	//     }
	// }, [error]);
	//
	// const onSubmit = async (data) => {
	//     // Handle form submission to update the routing document
	//     await fetch(`/api/routing-docs/${routingDocId}`, {
	//         method: 'PUT',
	//         body: JSON.stringify(data),
	//         headers: {
	//             'Content-Type': 'application/json',
	//         },
	//     });
	//     router.push('/routing-docs/list'); // Redirect after successful update
	// };
	//
	// if (!routingDoc) return <div>Loading...</div>;

	return <Box>Update page</Box>;
};

export default UpdateRoutingDoc;
