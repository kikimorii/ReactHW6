import { Link, useNavigate, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import styles from "./TodoItem.module.css";

export const TaskPage = () => {
    const params = useParams();
    const navigate = useNavigate();
    const todoURL = `http://localhost:3000/todos/${params.id}`;
    const [todoContent, setTodoContent] = useState({});
    const [itemContent, setItemContent] = useState({});
    const [isLoading, setIsLoading] = useState(false);
    const [isChangeList, setIsChangeList] = useState(false);

    useEffect(() => {
        setIsLoading(true);
        fetch(todoURL)
            .then((dataResponse) => dataResponse.json())
            .then((loadedData) => {
                if (loadedData.title === undefined) navigate('404')
                else {
                    setTodoContent(loadedData);
                    setItemContent(loadedData);
                };
            }).finally(() => setIsLoading(false));
    }, [isChangeList]);


    const isChanged = (itemContent.completed !== todoContent.completed) || (itemContent.title !== todoContent.title) ? true : false;

    const handleSubmit = (event) => {
        event.preventDefault()
        if (confirm(`Вы точно хотите изменить задачу?\n"${itemContent.title}"`)) {
            fetch(`http://localhost:3000/todos/${itemContent.id}`, {
                method: "PUT",
                headers: { 'Content-Type': 'application/json;charset=utf-8' },
                body: JSON.stringify({
                    title: itemContent.title,
                    completed: itemContent.completed,
                })
            }).finally(() => setIsChangeList(true));
        }
    }
    const handleOnChangeCheckbox = ({ target }) => setItemContent({ ...itemContent, completed: target.checked });
    const handleOnChangeInput = ({ target }) => { setItemContent({ ...itemContent, title: target.value }) };

    const handleClickToDelete = () => {
        if (confirm(`Вы точно хотите удалить задачу?\n"${itemContent.title}"`)) {
            fetch(`http://localhost:3000/todos/${itemContent.id}`, {
                method: "DELETE"
            }).finally(() => navigate(-1));
        }
    }
    return (
        <>
            {isLoading
                ?
                <div className="loaderWrapper">
                    <div className="loader"></div>
                </div>
                : (
                    <>
                        <form className={styles.form} onSubmit={handleSubmit}>
                            <input
                                type="checkbox"
                                checked={itemContent.completed}
                                onChange={handleOnChangeCheckbox}
                            />
                            <textarea
                                className={`${styles.input} ${itemContent.completed ? styles.compeletedTitle : ""}`}
                                type="text"
                                value={itemContent.title}
                                onChange={handleOnChangeInput}
                            />
                            {isChanged
                                ? <button className={styles.buttonSave} type="submit">Сохранить</button>
                                : ""
                            }
                            <button className={styles.buttonReset} onClick={handleClickToDelete} type="button">Удалить</button>
                        </form>
                        <Link to="/" className="backBtn">Назад</Link>
                    </>
                )
            }
        </>
    )
}