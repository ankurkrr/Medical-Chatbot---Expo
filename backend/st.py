# chatbot_ui.py
import streamlit as st
import requests

st.set_page_config(page_title="Chatbot", layout="centered")

st.title("🤖 Falcon Chatbot")

if "chat_history" not in st.session_state:
    st.session_state.chat_history = []

user_input = st.text_input("You:", key="input")

if st.button("Send") and user_input:
    try:
        response = requests.post(
            "http://localhost:8000/chat/chat",
            json={"message": user_input}
        )
        data = response.json()

        if "response" in data:
            bot_reply = data["response"]
            st.session_state.chat_history.append(("You", user_input))
            st.session_state.chat_history.append(("Bot", bot_reply))
        else:
            st.error("Error: " + data.get("error", "Unknown error"))

    except Exception as e:
        st.error(f"Error connecting to API: {e}")

# Display chat history
for sender, msg in st.session_state.chat_history:
    if sender == "You":
        st.markdown(f"**🧑‍💬 {sender}:** {msg}")
    else:
        st.markdown(f"**🤖 {sender}:** {msg}")
