import { useState } from "react";
import MoodsTop from "./Moods-top";
import MoodsBootom from "./Moods-bootom";
import MoodsMid from "./Moods-mid";
import ModalSequence from "./ModalSequence";

function Moods() {
  const [modalFinished, setModalFinished] = useState(false);

  return (
    <>
      {!modalFinished && <ModalSequence onFinish={() => setModalFinished(true)} />}
      <MoodsTop />
      <MoodsMid />
      <MoodsBootom />
    </>
  );
}

export default Moods;
