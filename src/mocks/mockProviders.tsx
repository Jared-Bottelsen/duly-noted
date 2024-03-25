import MockUserContext from './mockUserContext';
import { SessionProvider } from "next-auth/react";
import { trpc } from '~/utils/trpc';

interface Props {
    children: JSX.Element;
}

const MyComponentWrapper = ({children}: Props) => {

    const mockSession = {
        user: {
            id: '1',
            name: 'Test User',
            email: '',
        }
    } as any;

    return (
        <SessionProvider session={mockSession}>
            <MockUserContext>
                {children} 
            </MockUserContext>
        </SessionProvider>
    )
};

export default trpc.withTRPC(MyComponentWrapper) as any;