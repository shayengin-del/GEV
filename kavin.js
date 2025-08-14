document.addEventListener('DOMContentLoaded', () => {
    const dateInput = document.getElementById('date');
    const driverList = document.querySelector('.driver-list');
    const carList = document.querySelector('.car-list');
    const roundList = document.querySelector('.round-list');

    // פונקציה לבחירת לחצן יחיד בקבוצה
    function handleSelection(event) {
        if (event.target.classList.contains('selection-button')) {
            const currentList = event.currentTarget;
            const buttons = currentList.querySelectorAll('.selection-button');

            buttons.forEach(button => {
                button.classList.remove('active');
            });

            event.target.classList.add('active');
        }
    }

    // הוספת מאזין אירועים לכל רשימה
    driverList.addEventListener('click', handleSelection);
    carList.addEventListener('click', handleSelection);
    roundList.addEventListener('click', handleSelection);

    // פונקציה למניעת בחירת ימי שישי ושבת
    dateInput.addEventListener('input', (event) => {
        const selectedDate = new Date(event.target.value);
        const dayOfWeek = selectedDate.getDay(); // 0 = ראשון, 6 = שבת

        if (dayOfWeek === 5 || dayOfWeek === 6) { // 5 = שישי, 6 = שבת
            alert('לא ניתן לבחור ימי שישי ושבת.');
            event.target.value = ''; // מנקה את התאריך שנבחר
        }
    });
});