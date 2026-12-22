import RoomDetailPageClient from "@/app/rooms/[id]/RoomDetailPageClient";
import Modal from "./Modal";

// ediniy dizayn komnati i v modalke, i na otdelnoy stranice
export default function RoomDetailModalPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Modal>
      <RoomDetailPageClient params={params} inModal />
    </Modal>
  );
}
