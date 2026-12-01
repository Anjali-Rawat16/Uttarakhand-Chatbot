# Python ML service

On Windows PowerShell, from this folder:

```powershell
py -m venv venv
.\venv\Scripts\Activate.ps1
pip install -r requirements.txt
python app.py
```

If PowerShell blocks activation, use Command Prompt and run:

```bat
venv\Scripts\activate.bat
```

The service health check is at http://127.0.0.1:8000/.
The training dataset and Naive Bayes model will be added in the next step.
