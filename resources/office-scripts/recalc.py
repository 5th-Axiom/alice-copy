#!/usr/bin/env python3
"""
Excel formula recalculation using LibreOffice + openpyxl error checking.
Usage: python3 recalc.py <excel_file>
Output: JSON report to stdout
"""
import sys
import json
import subprocess
import os
import tempfile
import shutil


def find_soffice():
    """Find LibreOffice binary."""
    candidates = [
        '/Applications/LibreOffice.app/Contents/MacOS/soffice',
        '/usr/bin/soffice',
        '/usr/local/bin/soffice',
        shutil.which('soffice'),
    ]
    for c in candidates:
        if c and os.path.isfile(c):
            return c
    return None


def recalc_with_libreoffice(filepath):
    """Recalculate formulas using LibreOffice headless."""
    soffice = find_soffice()
    if not soffice:
        return {"error": "LibreOffice not found. Please install LibreOffice."}

    tmpdir = tempfile.mkdtemp(prefix='alice-recalc-')
    try:
        abs_path = os.path.abspath(filepath)
        result = subprocess.run(
            [soffice, '--headless', '--calc', '--convert-to', 'xlsx',
             '--outdir', tmpdir, abs_path],
            capture_output=True, text=True, timeout=60
        )
        recalced = os.path.join(tmpdir, os.path.basename(filepath))
        if os.path.exists(recalced):
            shutil.copy2(recalced, filepath)
    except subprocess.TimeoutExpired:
        return {"error": "LibreOffice recalculation timed out"}
    except Exception as e:
        return {"error": f"LibreOffice error: {str(e)}"}
    finally:
        shutil.rmtree(tmpdir, ignore_errors=True)

    return None


def check_errors(filepath):
    """Check for formula errors using openpyxl."""
    try:
        import openpyxl
    except ImportError:
        return {"error": "openpyxl not installed. Run: pip install openpyxl"}

    wb = openpyxl.load_workbook(filepath, data_only=True)
    errors = {}
    total_errors = 0

    excel_errors = {
        '#NULL!', '#DIV/0!', '#VALUE!', '#REF!',
        '#NAME?', '#NUM!', '#N/A', '#GETTING_DATA',
    }

    for ws in wb.worksheets:
        for row in ws.iter_rows():
            for cell in row:
                if (cell.value is not None
                        and isinstance(cell.value, str)
                        and cell.value in excel_errors):
                    err_type = cell.value
                    if err_type not in errors:
                        errors[err_type] = {"count": 0, "locations": []}
                    errors[err_type]["count"] += 1
                    errors[err_type]["locations"].append(
                        f"{ws.title}!{cell.coordinate}")
                    total_errors += 1

    total_formulas = 0
    wb2 = openpyxl.load_workbook(filepath)
    for ws in wb2.worksheets:
        for row in ws.iter_rows():
            for cell in row:
                if (cell.value
                        and isinstance(cell.value, str)
                        and cell.value.startswith('=')):
                    total_formulas += 1
    wb2.close()
    wb.close()

    return {
        "status": "errors_found" if total_errors > 0 else "success",
        "total_formulas": total_formulas,
        "total_errors": total_errors,
        "error_summary": errors,
    }


def main():
    if len(sys.argv) < 2:
        print(json.dumps({"error": "Usage: python3 recalc.py <excel_file>"}))
        sys.exit(1)

    filepath = sys.argv[1]
    if not os.path.exists(filepath):
        print(json.dumps({"error": f"File not found: {filepath}"}))
        sys.exit(1)

    lo_result = recalc_with_libreoffice(filepath)
    if lo_result and "error" in lo_result:
        pass

    report = check_errors(filepath)
    if lo_result and "error" in lo_result:
        report["libreoffice_warning"] = lo_result["error"]

    print(json.dumps(report, ensure_ascii=False))


if __name__ == '__main__':
    main()
