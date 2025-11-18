import { useEffect, useState } from "react";
import { supabase } from "./supabase";
import { Link } from "react-router-dom";

export default function Users() {
  const [profiles, setProfiles] = useState([]);
  const [meId, setMeId] = useState();
  const [friendTrue, setFriendTrue] = useState([]);
  const [friendFalse, setFriendFalse] = useState([]);
  const [friendProcess, setFriendProcess] = useState([]);

  // получаем наш id
  useEffect(() => {
    async function loadData() {
      const { data } = await supabase.auth.getUser();
      setMeId(data?.user?.id ?? null);
    }
    loadData();
  }, []);
  useEffect(() => {
    async function load() {
      const { data, error } = await supabase
        .from("profiles")
        .select("id, email");
      setProfiles(data);
    }
    load();
  }, []);

  /////кто уде в друщьях
  useEffect(() => {
    async function loadData() {
      const { data } = await supabase
        .from("friendship")
        .select("id, requester_id, addressee_id, status")
        .or(`requester_id.eq.${meId}, addressee_id.eq.${meId}`)
        .eq("status", true);
      setFriendTrue(data);
    }
    loadData();
  }, [meId]);
  /////кто отправил заявку
  useEffect(() => {
    async function loadData() {
      const { data } = await supabase
        .from("friendship")
        .select("id, requester_id, addressee_id, status")
        .or(`requester_id.eq.${meId}, addressee_id.eq.${meId}`)
        .eq("status", false);
      setFriendProcess(data);
    }
    loadData();
  }, [meId]);

  return (
    <div>
      <p>Пользователи</p>
      <ul>
        {profiles.map((element) => (
          <li key={element.id}>
            <Link to={`/chat/${element.id}`}>{element.email}</Link>
            <button>dob v dr</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
