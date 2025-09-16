import React from 'react'
import { useParams } from 'react-router-dom'
import { ZegoUIKitPrebuilt } from '@zegocloud/zego-uikit-prebuilt';

const HomePage = () => {

    const { username, roomid } = useParams();

    const onMeeting = async (element) => {
        const appID = '';
        const serverSecret = "";
        const kitToken = ZegoUIKitPrebuilt.generateKitTokenForTest(
            appID,
            serverSecret,
            roomid,
            "uid",
            username
        )

        const zp = ZegoUIKitPrebuilt.create(kitToken);

        zp.joinRoom({
            container: element,
            scenario: {
                mode: ZegoUIKitPrebuilt.VideoConference,
            },
        })
    }
    return (
        <div>
            <div
                ref={onMeeting}
                style={{ width: '100vw', height: '100vh' }}
            />
        </div>
    )
}

export default HomePage