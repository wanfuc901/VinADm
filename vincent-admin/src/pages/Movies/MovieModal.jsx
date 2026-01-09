import Modal from "../../components/ui/Modal";
import Button from "../../components/ui/Button";
import MovieForm from "./MovieForm";

export default function MovieModal({ open, onClose }) {
  return (
    <Modal
      open={open}
      title="Add Movie"
      onClose={onClose}
      footer={
        <div style={{ display: "flex", gap: 10, justifyContent: "flex-end" }}>
          <Button variant="ghost" onClick={onClose}>Cancel</Button>
          <Button onClick={() => alert("Save (placeholder)")}>Save</Button>
        </div>
      }
    >
      <MovieForm />
    </Modal>
  );
}
