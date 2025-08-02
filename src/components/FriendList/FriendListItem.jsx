import clsx from "clsx";
import css from "./FriendListItem.module.css";
export default function FriendListItem({ friend: { avatar, name, isOnline } }) {
  const statusClsx = clsx(
    css.status,
    isOnline ? css.statusGreen : css.statusRed
  );

  return (
    <div className={css.item}>
      <img src={avatar} alt="Avatar" width="48" />
      <p className={css.name}>{name}</p>
      <p className={statusClsx}>{isOnline ? "Online" : "Offline"}</p>
    </div>
  );
}
