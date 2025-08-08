document.addEventListener('DOMContentLoaded', function() {
    const components = {
        'midterm1': { max: 100, weight: 15 },
        'midterm2': { max: 100, weight: 15 },
        'final': { max: 100, weight: 30 },
        'assignment1': { max: 10, weight: 3 },
        'assignment2': { max: 50, weight: 3 },
        'assignment3': { max: 100, weight: 4 },
        'assignment4': { max: 100, weight: 7 },
        'assignment5': { max: 50, weight: 3 },
        'assignment6': { max: 100, weight: 8 },
        'assignment7': { max: 100, weight: 10 },
        'participation': { max: 8, weight: 2 }
    };

    // Add event listeners for both sliders and number inputs
    Object.keys(components).forEach(componentId => {
        const slider = document.getElementById(`${componentId}-slider`);
        const input = document.getElementById(`${componentId}-input`);
        const max = components[componentId].max;

        // Slider input handler
        slider.addEventListener('input', function() {
            const value = parseFloat(this.value);
            updateValues(componentId, value, 'slider');
        });

        // Number input handlers
        input.addEventListener('input', function() {
            // Allow typing, don't immediately format
            let value = this.value;
            if (value === '') return; // Allow empty field while typing
            
            value = parseFloat(value);
            if (isNaN(value)) {
                value = 0;
            }
            // Don't clamp while typing, only on blur
            updateValues(componentId, value, 'input');
        });

        // Format and clamp on blur
        input.addEventListener('blur', function() {
            let value = parseFloat(this.value) || 0;
            value = Math.min(Math.max(value, 0), max);
            value = parseFloat(value.toFixed(2));
            updateValues(componentId, value, 'blur');
        });
    });

    function updateValues(componentId, value, source) {
        const slider = document.getElementById(`${componentId}-slider`);
        const input = document.getElementById(`${componentId}-input`);
        const max = components[componentId].max;

        if (source === 'slider') {
            // Update input with formatted value from slider
            input.value = parseFloat(value).toFixed(2);
            slider.value = value;
        } else if (source === 'input') {
            // Update slider but don't format input yet
            slider.value = value;
        } else if (source === 'blur') {
            // Format both on blur
            const clampedValue = Math.min(Math.max(value, 0), max);
            slider.value = clampedValue;
            input.value = clampedValue.toFixed(2);
        }

        // Calculate and update final grade
        calculateFinalGrade();
    }

    function calculateFinalGrade() {
        let weightedSum = 0;

        // Calculate weighted sum for each component
        for (const [id, info] of Object.entries(components)) {
            const score = parseFloat(document.getElementById(`${id}-input`).value) || 0;
            const percentage = (score / info.max) * 100;
            weightedSum += (percentage * info.weight) / 100;
        }
        
        // Update the display with 2 decimal places
        document.getElementById('final-grade').textContent = `${weightedSum.toFixed(2)}%`;
    }
});