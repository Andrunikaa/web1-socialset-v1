import { useEffect, useState } from "react";
import { supabase } from "./supabase";

export default function Friends() {
  const [friends, setFriends] = useState([]);
  const [meId, setMeId] = useState();

  // получаем наш id
  useEffect(() => {
    async function loadData() {
      const { data } = await supabase.auth.getUser();
      setMeId(data?.user?.id ?? null);
    }
    loadData();
  }, []);

  useEffect(() => {
    async function loadFriends() {
      if (!meId) return;

      const { data } = await supabase
        .from("friendship")
        .select("id, requester_id, addressee_id, status")
        .or(`requester_id.eq.${meId}, addressee_id.eq.${meId}`)
        .eq("status", true);
      setFriends(data); // Добавляем fallback
    }

    loadFriends();
  }, [meId]); // Добавляем meId в зависимости

  return (
    <div>
      <h1>Список друзей:</h1>
      <ul>
        {friends.map((friend) => (
          <li key={friend.id}>{friend.requester_id}</li>
        ))}
      </ul>
    </div>
  );
}
