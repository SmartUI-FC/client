import { useState } from "react";

interface Props {
  attentionType: number;
}

const UserAttentionRetainer = ({ attentionType }: Props) => {
  const [height, setHeight] = useState<number | null>(null);
  const [weight, setWeight] = useState<number | null>(null);

  if (attentionType === 1) {
    return (
      <div>
        <iframe
          width="560"
          height="315"
          src="https://www.youtube.com/embed/Q5KtBKk4hC0"
          frameborder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowfullscreen
        ></iframe>
        <iframe
          width="560"
          height="315"
          src="https://www.youtube.com/embed/TTXcHEMfLb4"
          frameborder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowfullscreen
        ></iframe>
      </div>
    );
  }

  if (attentionType === 2) {
    return (
      <div>
        <input
          type="text"
          placeholder="Dame tu altura"
          onChange={(e) => {
            setHeight(Number(e.target.value));
          }}
        />
        <input
          type="text"
          placeholder="Dame tu peso"
          onChange={(e) => {
            setWeight(Number(e.target.value));
          }}
        />

        {height && weight && (
          <p>
            Tu edad es {height}cm y tu altura es {weight}kg
          </p>
        )}
      </div>
    );
  }
};

export default UserAttentionRetainer;
