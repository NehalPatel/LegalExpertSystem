# Legal Expert System

A web-based legal expert system that uses Prolog for legal reasoning.

## Configuration

### SWI-Prolog Path

The system requires SWI-Prolog to be installed. By default, it looks for SWI-Prolog at:
```
C:\Program Files\swipl\bin\swipl.exe
```

If your SWI-Prolog is installed in a different location, you can set the path using an environment variable:

```
set PROLOG_PATH=C:\path\to\your\swipl.exe
```

Then start the server:

```
node server.js
```

## Running the Application

1. Install dependencies:
   ```
   npm install
   ```

2. Start the server:
   ```
   node server.js
   ```

3. Open your browser and navigate to:
   ```
   http://localhost:3000
   ```