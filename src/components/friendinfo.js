import Avatar from "./avatar";

export default function FriendInfo() {

    return (
        <div className="flex gap-2">
                                <Avatar/>
                                <div>
                                    <h3 className="font-bold">Stefan Salvatore</h3>
                                    <div className="text-sm">5 mutual friends</div>
                                </div>
                            </div>
    );
}